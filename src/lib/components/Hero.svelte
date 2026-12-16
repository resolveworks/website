<script>
  import { formatDate } from '$lib/site.js';

  // Hero variants across the site: full (homepage, with CTA links),
  // "small" (page intro) and "medium" (article, with date).
  let { title, size = null, tagline = null, intro = null, date = null, author = null, children = null } = $props();
</script>

<section class="section section-hero{size ? ` section-hero-${size}` : ''} section-light">
  <header class="hero-block">
    <h1>{title}</h1>
    {#if tagline}
      <p class="tagline">{tagline}</p>
    {/if}
    {#if intro}
      <p>{intro}</p>
    {/if}
    {#if date}
      <div>
        {#if author}By {author} ·{/if} <time datetime={date}>{formatDate(date)}</time>
      </div>
    {/if}
    {#if children}
      <p class="hero-cta">
        {@render children()}
      </p>
    {/if}
  </header>
</section>
