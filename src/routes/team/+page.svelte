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

  const teamPage = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'Our team',
    url: `${SITE_URL}/team/`,
    description: SITE_DESCRIPTIONS.team,
    about: organization,
    mainEntity: people
  };
</script>

<Seo
  title={pageTitle('Our team')}
  socialTitle="Our team"
  description={SITE_DESCRIPTIONS.team}
  ogImage={`${SITE_URL}/og/team.png`}
/>

<div class="team-page">
  <div class="visualization-container">
    <Visualization embeddingsKey="team" />
  </div>

  <main>
    <Hero title="Our team" size="small">
      {#snippet intro()}
        We’re Ada and Johan, partners at Resolve. We often teach together. At
        <a href="https://resolveworks.github.io/dataharvest2026/">Dataharvest</a> we tackled a question we both run into:
        how do you find documents about the same thing when the authors use different words?
      {/snippet}
    </Hero>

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

<JsonLd data={teamPage} />
