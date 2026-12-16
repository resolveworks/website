<script>
  import Seo from '$lib/components/Seo.svelte';
  import Hero from '$lib/components/Hero.svelte';
  import Visualization from '$lib/components/Visualization.svelte';
  import JsonLd from '$lib/components/JsonLd.svelte';
  import { team } from '$lib/data/team.js';
  import { SITE_URL, pageTitle, formatDate } from '$lib/site.js';
  import { organization, people } from '$lib/schema.js';

  let { data, children } = $props();

  const author = $derived(team.find((member) => member.name === data.author));
  const github = $derived(author.github ?? author.links.GitHub);
  const articleUrl = $derived(`${SITE_URL}/articles/${data.slug}/`);

  // Stable @ids: the same Person and Organization are declared on the
  // homepage; repeating the ids lets crawlers merge them into one node each.
  const articleLd = $derived({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${articleUrl}#article`,
    headline: data.title,
    description: data.intro,
    datePublished: data.date,
    dateModified: data.dateModified,
    image: `${SITE_URL}/og/articles/${data.slug}.png`,
    url: articleUrl,
    mainEntityOfPage: { '@type': 'WebPage', '@id': articleUrl },
    author: people.find((person) => person.name === data.author),
    publisher: {
      '@type': 'Organization',
      '@id': organization['@id'],
      name: organization.name,
      logo: organization.logo
    }
  });
</script>

<Seo
  title={pageTitle(data.title)}
  socialTitle={data.title}
  description={data.intro}
  author={author.name}
  ogType="article"
  ogImage={`${SITE_URL}/og/articles/${data.slug}.png`}
  publishedTime={data.date}
  modifiedTime={data.dateModified}
/>

<div class="article-page">
  <div class="visualization-container">
    <Visualization embeddingsKey={`articles/${data.slug}`} />
  </div>

  <main>
    <article>
      <Hero title={data.title} size="medium" tagline={data.intro} author={author.name} date={data.date} />

      <section class="section section-light">
        {@render children()}
      </section>

      {#if data.related.length}
        <section class="section section-light">
          <!-- An <aside> on purpose: the embedding generator skips aside
               elements, so these baked-in links stay out of the article's
               own page embeddings. -->
          <aside class="related-articles">
            <h2>Related articles</h2>
            <dl>
              {#each data.related as article (article.slug)}
                <dt><a href={`/articles/${article.slug}/`}>{article.title}</a></dt>
                <dd><time datetime={article.date}>{formatDate(article.date)}</time></dd>
              {/each}
            </dl>
            <p><a href="/articles/">All articles <span aria-hidden="true">→</span></a></p>
          </aside>
        </section>
      {/if}

      <section class="section section-light">
        <aside class="author-block">
          <img src={author.avatar} alt={author.name} class="author-avatar" />
          <div class="author-info">
            <h2 class="author-name">{author.name}</h2>
            <div class="author-bio">
              {#each author.authorBio ?? [author.bio] as paragraph}
                <p>{paragraph}</p>
              {/each}
            </div>
            <dl class="author-links">
              <dt>LinkedIn</dt>
              <dd>
                <a href={author.links.LinkedIn} target="_blank" rel="noopener noreferrer">{author.links.LinkedIn}</a>
              </dd>
              {#if author.mastodon}
                <dt>Mastodon</dt>
                <dd>
                  <a href={author.mastodon} target="_blank" rel="me noopener noreferrer">{author.mastodon}</a>
                </dd>
              {/if}
              <dt>GitHub</dt>
              <dd>
                <a href={github} target="_blank" rel="noopener noreferrer">{github}</a>
              </dd>
            </dl>
          </div>
        </aside>
      </section>
    </article>
  </main>

  <JsonLd data={articleLd} />
</div>
