// Embedding visualization, ported from the original static script. Renders
// precomputed sentence-embedding scatter plots (data: static/embeddings.json).
import * as d3 from 'd3';

const FADE_DISTANCE = 110;
const MIN_OPACITY = 0.35;

// Measure line fragments, not their layout boxes: a short heading can sit in
// a full-width column without occupying the space beside it.
function foregroundRects(roots, bounds) {
  const rects = [];
  const range = document.createRange();
  for (const root of roots) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      if (!walker.currentNode.data.trim()) continue;
      range.selectNodeContents(walker.currentNode);
      rects.push(...range.getClientRects());
    }
    for (const element of root.querySelectorAll("img, video, canvas, svg, iframe, input, select, textarea, button")) {
      rects.push(...element.getClientRects());
    }
  }
  return rects.filter((r) => r.width && r.height && r.bottom >= bounds.top && r.top <= bounds.bottom);
}

function observeForeground(background, svg, update) {
  const roots = document.querySelectorAll("body > nav, main, body > footer");
  const measure = () => {
    const bounds = svg.getBoundingClientRect();
    const rects = foregroundRects(roots, bounds);
    const scale = bounds.width / svg.viewBox.baseVal.width;
    update((x, y, radius = 0) => {
      x = bounds.left + x * scale;
      y = bounds.top + y * scale;
      let distance = FADE_DISTANCE;
      for (const rect of rects) {
        const dx = Math.max(rect.left - x, 0, x - rect.right);
        const dy = Math.max(rect.top - y, 0, y - rect.bottom);
        distance = Math.min(distance, Math.hypot(dx, dy) - radius * scale);
        if (distance <= 0) return MIN_OPACITY;
      }
      return MIN_OPACITY + (1 - MIN_OPACITY) * distance / FADE_DISTANCE;
    });
  };

  // Text and graph scroll together. Only changes to the layout or content
  // require another measurement, never scroll or pointer movement.
  const resize = new ResizeObserver(measure);
  const changes = new MutationObserver(measure);
  resize.observe(background);
  resize.observe(svg);
  for (const root of roots) {
    resize.observe(root);
    changes.observe(root, { subtree: true, childList: true, characterData: true });
  }
  document.fonts.addEventListener("loadingdone", measure);
  return () => {
    resize.disconnect();
    changes.disconnect();
    document.fonts.removeEventListener("loadingdone", measure);
  };
}

export class EmbeddingVisualization {
  constructor(container, data) {
    this.container = container;
    this.background = container.closest(".visualization-container");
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
    this.stopObserving?.();
    this.svg?.remove();
    this.svg = null;
    this.tooltip?.remove();
    this.tooltip = null;
  }

  getBaseSize() {
    return Math.min(this.width, this.height);
  }

  getNodeRadius(z) {
    const scale = this.background ? 0.9 : 1;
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

    const points = new Map(this.nodes.map((d) => [d.id, {
      x: xScale(d.x), y: yScale(d.y), radius: this.getNodeRadius(d.z)
    }]));

    const maxOpacity = this.background ? 0.55 : 1;
    const hoverOpacity = this.background ? 0.75 : 1;
    const edgeOpacity = (d) => (0.35 + 0.65 * (d.strength ?? 1)) * maxOpacity;
    const lines = g
      .selectAll("line")
      .data(this.edges)
      .enter()
      .append("line")
      .attr("x1", (d) => points.get(d.source).x)
      .attr("y1", (d) => points.get(d.source).y)
      .attr("x2", (d) => points.get(d.target).x)
      .attr("y2", (d) => points.get(d.target).y)
      .attr("stroke", this.background ? "#a5a5a5" : "#d5d5d5")
      .attr("stroke-width", strokeWidth)
      .attr("stroke-opacity", edgeOpacity);

    // Paint back to front so overlap agrees with depth.
    const dots = g
      .selectAll("circle")
      .data([...this.nodes].sort((a, b) => a.z - b.z))
      .join("circle")
      .attr("class", "node")
      .attr("cx", (d) => points.get(d.id).x)
      .attr("cy", (d) => points.get(d.id).y)
      .attr("r", (d) => points.get(d.id).radius)
      .attr("fill", (d) => this.getNodeColor(d))
      .attr("stroke", "var(--color-light)")
      .attr("stroke-width", strokeWidth)
      .attr("cursor", "pointer");

    if (this.background) {
      this.stopObserving = observeForeground(this.background, this.svg.node(), (prominence) => {
        dots.attr("opacity", (d) => {
          const { x, y, radius } = points.get(d.id);
          return prominence(x, y, radius);
        });
        // Both endpoints can be in open space while the edge crosses text.
        lines.attr("opacity", (e) => {
          const { x, y } = points.get(e.source);
          const target = points.get(e.target);
          const dx = target.x - x;
          const dy = target.y - y;
          const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) / 40));
          let opacity = 1;
          for (let i = 0; i <= steps && opacity > MIN_OPACITY; i++) {
            opacity = Math.min(opacity, prominence(x + dx * i / steps, y + dy * i / steps));
          }
          return opacity;
        });
      });
    }

    const highlight = (node, active) => {
      const neighbours = new Set([node.id]);
      lines.filter((e) => e.source === node.id || e.target === node.id)
        .each((e) => neighbours.add(e.source).add(e.target))
        .style("opacity", active ? 1 : null)
        .attr("stroke-opacity", active ? hoverOpacity : edgeOpacity)
        .attr("stroke-width", active ? strokeWidth * 1.8 : strokeWidth);
      dots.filter((d) => neighbours.has(d.id))
        .style("opacity", active ? 1 : null)
        .attr("r", (d) => points.get(d.id).radius + (active && d === node ? 4 : 0))
        .attr("fill", (d) => this.getNodeColor(d, active));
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
