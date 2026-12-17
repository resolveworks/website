<script>
  import business from '$lib/data/business.json';
  import { team } from '$lib/data/team.js';
  import { SITE_DESCRIPTIONS, SITE_URL, pageTitle } from '$lib/site.js';
  import { organization, people } from '$lib/schema.js';
  import DefinitionList from '$lib/components/DefinitionList.svelte';
  import Hero from '$lib/components/Hero.svelte';
  import JsonLd from '$lib/components/JsonLd.svelte';
  import Seo from '$lib/components/Seo.svelte';
  import Visualization from '$lib/components/Visualization.svelte';

  const peoplePage = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'People',
    url: `${SITE_URL}/people/`,
    description: SITE_DESCRIPTIONS.people,
    about: organization,
    mainEntity: people
  };
</script>

<Seo
  title={pageTitle('People')}
  socialTitle="People"
  description={SITE_DESCRIPTIONS.people}
  ogImage={`${SITE_URL}/og/people.png`}
/>

<div class="people-page">
  <div class="visualization-container">
    <Visualization embeddingsKey="people" />
  </div>

  <main>
    <Hero title="People" size="small" intro="We’re Ada and Johan, partners at Resolve." />

    {#each team as partner}
      <section class="section section-light">
        <div class="two-column-block">
          <img class="two-column-right" src={partner.avatar} alt={partner.name} width="800" height="800" />
          <h2>{partner.name}</h2>
          <p><b>{partner.jobTitle}</b></p>
          <p>{partner.bio}</p>
          <h3>Selected work</h3>
          <DefinitionList>
            {#each partner.work as [project, contribution]}
              <dt>{project}</dt>
              <dd>{contribution}</dd>
            {/each}
          </DefinitionList>
          <p>
            {#each Object.entries(partner.links) as [label, url], index}
              {#if index > 0} &nbsp;·&nbsp; {/if}
              <a href={url}>{label}</a>
            {/each}
          </p>
        </div>
      </section>
    {/each}

    <section class="section section-light">
      <h2>Get in touch</h2>
      <p><a href={`mailto:${business.email}`}>{business.email}</a></p>
    </section>
  </main>
</div>

<JsonLd data={peoplePage} />
