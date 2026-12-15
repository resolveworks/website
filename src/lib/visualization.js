// Embedding visualization, ported from the original static script. Renders
// precomputed sentence-embedding scatter plots (data: static/embeddings.json).
import * as d3 from 'd3';

export class EmbeddingVisualization {
  constructor(container, data) {
    this.container = container;
    this.background = !!container.closest(".visualization-container");
    this.nodes = data.nodes || [];
    this.edges = data.edges || [];
    this.hue = data.hue ?? 200;
    this.svg = null;
    this.width = 0;
    this.height = 0;
  }

  init() {
    if (this.nodes.length === 0) return;
    this.createSvg();
    this.render();
  }

  destroy() {
    // Remove everything this instance appended, so the container is left
    // exactly as we found it (and a stray hover tooltip cannot outlive us).
    this.svg?.remove();
    this.svg = null;
    this.tooltip?.remove();
    this.tooltip = null;
  }

  getBaseSize() {
    return Math.min(this.width, this.height);
  }

  getNodeRadius(z) {
    const scale = this.background ? 0.8 : 1;
    return this.getBaseSize() * scale * (0.0075 + 0.0175 * z);
  }

  getStrokeWidth() {
    return this.getBaseSize() * (this.background ? 0.0008 : 0.0012);
  }

  positionTooltip(tooltip, event) {
    const tooltipWidth = tooltip.node().offsetWidth;
    const offset = 10;
    const wouldOverflow =
      event.clientX + offset + tooltipWidth > window.innerWidth;
    const left = wouldOverflow
      ? event.clientX - offset - tooltipWidth
      : event.clientX + offset;
    tooltip.style("top", event.clientY - 10 + "px").style("left", left + "px");
  }

  createSvg() {
    const rect = this.container.getBoundingClientRect();
    this.width = rect.width;
    this.height = rect.height;

    this.svg = d3
      .select(this.container)
      .append("svg")
      .attr("width", "100%")
      .attr("height", "100%")
      .attr("viewBox", `0 0 ${this.width} ${this.height}`)
      .attr("preserveAspectRatio", "xMidYMid meet");
  }

  getNodeColor({ position, z }, highlighted = false) {
    // Sentence order sets the hue; depth changes lightness without changing the palette.
    const hue = this.hue + (position - 0.5) * 90;
    if (!this.background) return d3.hsl(hue, 0.5, 0.55).formatHex();
    const lightness = highlighted ? 0.52 : 0.76 - 0.14 * z;
    return d3.hsl(hue, 0.65, lightness).formatHex();
  }

  render() {
    if (!this.svg || this.nodes.length === 0) return;

    const strokeWidth = this.getStrokeWidth();
    const padding = this.getNodeRadius(1) + strokeWidth / 2;

    const xScale = d3
      .scaleLinear()
      .domain([0, 1])
      .range([padding, this.width - padding]);

    const yScale = d3
      .scaleLinear()
      .domain([0, 1])
      .range([padding, this.height - padding]);

    // Clear existing content
    this.svg.selectAll("g").remove();

    const g = this.svg.append("g");

    // Build node lookup for edges
    const nodeById = new Map(this.nodes.map((n) => [n.id, n]));

    const maxOpacity = this.background ? 0.55 : 1;
    const edgeOpacity = (d) => (0.35 + 0.65 * (d.strength ?? 1)) * maxOpacity;
    const lines = g
      .selectAll("line")
      .data(this.edges)
      .enter()
      .append("line")
      .attr("x1", (d) => xScale(nodeById.get(d.source).x))
      .attr("y1", (d) => yScale(nodeById.get(d.source).y))
      .attr("x2", (d) => xScale(nodeById.get(d.target).x))
      .attr("y2", (d) => yScale(nodeById.get(d.target).y))
      .attr("stroke", this.background ? "#a5a5a5" : "#d5d5d5")
      .attr("stroke-width", strokeWidth)
      .attr("stroke-opacity", edgeOpacity);

    // Paint back to front so overlap agrees with depth.
    const dots = g
      .selectAll("circle")
      .data([...this.nodes].sort((a, b) => a.z - b.z))
      .join("circle")
      .attr("class", "node")
      .attr("cx", (d) => xScale(d.x))
      .attr("cy", (d) => yScale(d.y))
      .attr("r", (d) => this.getNodeRadius(d.z))
      .attr("fill", (d) => this.getNodeColor(d))
      .attr("stroke", "var(--color-light)")
      .attr("stroke-width", strokeWidth)
      .attr("cursor", "pointer");

    const highlight = (node, active) => {
      const neighbours = new Set([node.id]);
      lines.filter((e) => e.source === node.id || e.target === node.id)
        .each((e) => neighbours.add(e.source).add(e.target))
        .attr("stroke-opacity", active ? 1 : edgeOpacity)
        .attr("stroke-width", active ? strokeWidth * 2 : strokeWidth);
      dots.filter((d) => neighbours.has(d.id))
        .attr("fill", (d) => this.getNodeColor(d, active))
        .attr("stroke", (d) => active && d === node ? "var(--color-dark)" : "var(--color-light)");
    };

    dots
      .on("mouseenter", (event, d) => {
        highlight(d, true);
        this.tooltip = d3
          .select("body")
          .append("div")
          .attr("class", "tooltip")
          .text(d.text);
        this.positionTooltip(this.tooltip, event);
      })
      .on("mousemove", (event) => {
        if (this.tooltip) {
          this.positionTooltip(this.tooltip, event);
        }
      })
      .on("mouseleave", (event, d) => {
        highlight(d, false);
        if (this.tooltip) {
          this.tooltip.remove();
          this.tooltip = null;
        }
      });
  }
}

// Fetch /embeddings.json once per session and share it between all
// visualizations on the page (articles index renders one per article).
// Server-side (prerendering) there is nothing to fetch — the {#await}
// pending state renders nothing.
let embeddingsPromise;

export function loadEmbeddings() {
  if (typeof window === 'undefined') return Promise.resolve({});
  embeddingsPromise ??= fetch("/embeddings.json")
    .then((response) => (response.ok ? response.json() : {}))
    .catch(() => ({}));
  return embeddingsPromise;
}

// Attachment factory: mounts a D3 chart into the element and tears it down
// before the attachment re-runs (new data) or the element is removed.
// https://svelte.dev/docs/svelte/@attach
/**
 * @param {object} data
 * @returns {import('svelte/attachments').Attachment}
 */
export function embeddingChart(data) {
  return (element) => {
    const viz = new EmbeddingVisualization(element, data);
    viz.init();
    return () => viz.destroy();
  };
}
