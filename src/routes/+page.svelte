<script>
  import business from '$lib/data/business.json';
  import { SITE_URL, SITE_DESCRIPTIONS, pageTitle, mailtoHref, formatDate } from '$lib/site.js';
  import { organization, people, website } from '$lib/schema.js';
  import Seo from '$lib/components/Seo.svelte';
  import Hero from '$lib/components/Hero.svelte';
  import Features from '$lib/components/Features.svelte';
  import Visualization from '$lib/components/Visualization.svelte';
  import About from '$lib/components/About.svelte';
  import JsonLd from '$lib/components/JsonLd.svelte';
  import talks from '$lib/data/talks.json';

  let { data } = $props();
</script>

<Seo
  title={pageTitle('Software & data engineering for work that matters')}
  description={SITE_DESCRIPTIONS.home}
  socialTitle="Software & data engineering for work that matters"
  ogImage={`${SITE_URL}/og/home.png`}
/>

<div class="home-page">
  <div class="visualization-container">
    <Visualization embeddingsKey="home" />
  </div>

  <main>
    <Hero
      title="Most IT work is pointless."
      tagline="We take on the part that isn't: hard software and data problems for organizations doing work that matters."
    >
      <a href={mailtoHref(business.contact.subject, business.contact.body)}>
        <span aria-hidden="true">→</span>
        Hire us
      </a>
      <a href="#work" class="secondary">
        <span aria-hidden="true">↓</span>
        See our work
      </a>
    </Hero>

    <section class="section section-light">
      <h2>Resolve is a small research and development unit in the mountains of Austria.</h2>
    </section>

    <section id="work" class="section section-dark">
      <h2>Our work</h2>
      <Features columns={2}>
        <li>
          <h3>EveryPolitician</h3>
          <p><b>Who holds power, where and when?</b></p>
          <p>
            We’re building a global database of political officeholders and the tools to check each claim against
            the source it came from.
          </p>
          <p><a href="/projects/#everypolitician">Explore EveryPolitician <span aria-hidden="true">→</span></a></p>
        </li>
        <li>
          <h3>Data Frosch</h3>
          <p><b>How do you learn from people you’ve never met?</b></p>
          <p>
            Journalists across Europe face many of the same problems, often working in isolation. With Data Frosch,
            we’re exploring how to bring them together to share what they know.
          </p>
          <p><a href="/projects/#data-frosch">Explore Data Frosch <span aria-hidden="true">→</span></a></p>
        </li>
      </Features>
      <p><a href="/projects/">All projects <span aria-hidden="true">→</span></a></p>
    </section>

    <section class="section section-light">
      <h2>About us</h2>
      <About />
    </section>

    <section class="section section-light">
      <h2>Writing &amp; speaking</h2>
      <p>We think in public — essays on this site, talks at conferences and meetups.</p>
      <div class="writing-speaking">
        <div>
          <h3>Latest articles</h3>
          <dl>
            {#each data.articles.slice(0, 5) as article (article.slug)}
              <dt><a href={`/articles/${article.slug}/`}>{article.title}</a></dt>
              <dd><time datetime={article.date}>{formatDate(article.date)}</time></dd>
            {/each}
          </dl>
          <p><a href="/articles/">All articles <span aria-hidden="true">→</span></a></p>
        </div>
        {#if talks.length}
          <div>
            <h3>Latest talks</h3>
            <dl>
              {#each talks.slice(0, 5) as talk (talk.url)}
                <dt>
                  <a href={talk.url} target="_blank" rel="noopener"
                    >{talk.title} <span aria-hidden="true">↗</span></a
                  >
                </dt>
                <dd>
                  {talk.event} ·
                  <time datetime={talk.date}>{formatDate(talk.date)}</time>
                </dd>
              {/each}
            </dl>
          </div>
        {/if}
      </div>
    </section>
  </main>

  <JsonLd data={{ '@context': 'https://schema.org', ...website }} />
  <JsonLd data={{ '@context': 'https://schema.org', ...organization }} />
  {#each people as person}
    <JsonLd data={{ '@context': 'https://schema.org', ...person }} />
  {/each}
</div>
