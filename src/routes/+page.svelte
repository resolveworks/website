<script>
  import business from '$lib/data/business.json';
  import { ada } from '$lib/data/team.js';
  import { SITE_URL, SITE_DESCRIPTIONS, pageTitle, mailtoHref } from '$lib/site.js';
  import { organization, people, website } from '$lib/schema.js';
  import Seo from '$lib/components/Seo.svelte';
  import Hero from '$lib/components/Hero.svelte';
  import Features from '$lib/components/Features.svelte';
  import DefinitionList from '$lib/components/DefinitionList.svelte';
  import Visualization from '$lib/components/Visualization.svelte';
  import About from '$lib/components/About.svelte';
  import JsonLd from '$lib/components/JsonLd.svelte';
  import faqQuestions from '$lib/data/faq.json';
  import talks from '$lib/data/talks.json';
  import { formatDate } from '$lib/site.js';

  let { data } = $props();

  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqQuestions.map(({ question, paragraphs }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: paragraphs.join('\n\n')
      }
    }))
  };
</script>

<Seo
  title={pageTitle('Data journalism, training & software engineering')}
  description={SITE_DESCRIPTIONS.home}
  socialTitle="Data journalism, training & software engineering"
  ogImage={`${SITE_URL}/og/home.png`}
/>

<div class="home-page">
  <div class="visualization-container">
    <Visualization embeddingsKey="home" />
  </div>

  <main>
    <Hero
      title="Most IT work is pointless."
      tagline="We’re Ada and Johan. We work on the part that isn’t: investigating stories, building research tools and teaching journalists how to work with data."
    >
      <a href={mailtoHref(business.contact.subject, business.contact.body)}>
        <span aria-hidden="true">→</span>
        Contact us
      </a>
      <a href="#work" class="secondary">
        <span aria-hidden="true">↓</span>
        See our work
      </a>
    </Hero>

    <section class="section section-light">
      <h2>Something resembling a plan.</h2>
      <p>
        Every engagement starts with the best plan we can make — and the near-certainty that real data will punch holes in
        it. What stays fixed is how we work: in the open, in small pieces, with you close enough to steer.
      </p>
      <Features columns={3}>
        <li>
          <h3>Show, don't tell.</h3>
          <p>You judge <b>working software</b> running against your data, early enough that changing course is still cheap.</p>
        </li>
        <li>
          <h3>Dead ends included.</h3>
          <p>
            We write down <b>what didn't work</b> and why. Read Johan’s <a
              href="https://discuss.opensanctions.org/t/poliloom-loom-for-weaving-politicians-data/121">PoliLoom devlog</a> to see what that looks like.
          </p>
        </li>
        <li>
          <h3>You keep the keys.</h3>
          <p><b>Code, documentation, and a team</b> that understands what's running. Built to hand over, not to be needed.</p>
        </li>
      </Features>
    </section>

    <section class="section section-dark">
      <h2>What we do</h2>
      <Features columns={2}>
        <li>
          <h3>Data journalism</h3>
          <p>
            Ada works with reporters across borders to investigate questions like who benefits from European farm
            subsidies and how much governments spend on migration policy.
          </p>
        </li>
        <li>
          <h3>Research tools</h3>
          <p>
            Johan builds software to search large document collections, match records across languages and check
            extracted facts against their sources.
          </p>
        </li>
        <li>
          <h3>Training &amp; mentoring</h3>
          <p>
            Ada teaches data skills and mentors journalists through <a href={ada.links['Data Frosch']}>Data Frosch</a>.
            Together we run workshops on using tools like text embeddings in investigations.
          </p>
        </li>
        <li>
          <h3>Full-stack engineering</h3>
          <p>
            Johan builds and runs the whole system, from the database and pipelines to the interface people use
            to review, correct and explore the data.
          </p>
        </li>
      </Features>
    </section>

    <section id="work" class="section section-light">
      <h2>Current work</h2>
      <DefinitionList>
        <dt>Project</dt>
        <dd>
          <a href="https://loom.everypolitician.org">PoliLoom</a>, part of <a href="https://everypolitician.org/"
            >EveryPolitician</a
          >: structuring politicians' data for investigators and the accountability sector.
        </dd>
        <dt>Client</dt>
        <dd><a href="https://www.opensanctions.org/">OpenSanctions</a></dd>
        <dt>Role</dt>
        <dd>Johan Schuijt — project lead, EveryPolitician (2025–present)</dd>
      </DefinitionList>
      <Features columns={3}>
        <li>
          <h3>The problem</h3>
          <p>
            Assemble and verify structured politician data from Wikipedia/Wikidata and the wider web, across languages,
            ensuring provenance, correctness, and scale.
          </p>
        </li>
        <li>
          <h3>Solution highlights</h3>
          <p>
            <b>Two-stage extraction pipeline</b>: LLM extracts free-text positions → hybrid search maps to existing entities
            → LLM reconciles.
          </p>
          <p>
            <b>Fast hybrid search</b>: Meilisearch with OpenAI embeddings for combined semantic and lexical entity matching
          </p>
          <p>
            <b>Source verification</b>: web sources archived as MHTML via Playwright and reviewed through a FastAPI + Next.js
            confirmation UI
          </p>
        </li>
        <li>
          <h3>Impact</h3>
          <p>
            <b>Receipts</b>: Every extracted fact links to the exact sentence in the archived source page, highlighted
            for the evaluator.
          </p>
          <p><b>Upstream</b>: Confirmed statements are pushed to Wikidata on the evaluator's behalf.</p>
          <p><b>It learns</b>: Rejected statements feed back into improving the extraction.</p>
        </li>
      </Features>
      <p>
        LLM entity reconciliation actually works well, and with human-in-the-loop verification, it's both accurate and accountable. <a
          href="https://discuss.opensanctions.org/t/poliloom-loom-for-weaving-politicians-data/121">Read the devlog</a
        >, or the <a href="https://blog.wikimedia.de/2026/07/08/everypolitician-mit-wikidata/">Wikimedia Deutschland interview</a> about the project. The <a
          href="https://discuss.opensanctions.org/t/kolkhoz-pravda/322">Kolkhoz &amp; Pravda projects</a
        > ask the next question: can the same ideas work on any page — and how do you find the pages worth reading?
      </p>
    </section>

    <section class="section section-light">
      <h2>Writing &amp; speaking</h2>
      <p>Read <a href="https://homolova.sk/">Ada’s writing</a> and Johan’s essays, or catch us at conferences and meetups.</p>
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

    <section class="section section-light">
      <h2>About us</h2>
      <About />
    </section>

    <section class="section section-light">
      <h2>Frequently asked questions</h2>
      {#each faqQuestions as { question, paragraphs } (question)}
        <details>
          <summary>{question}</summary>
          {#each paragraphs as paragraph}
            <p>{paragraph}</p>
          {/each}
        </details>
      {/each}
    </section>
  </main>

  <JsonLd data={{ '@context': 'https://schema.org', ...website }} />
  <JsonLd data={{ '@context': 'https://schema.org', ...organization }} />
  {#each people as person}
    <JsonLd data={{ '@context': 'https://schema.org', ...person }} />
  {/each}
  <JsonLd data={faqPage} />
</div>
