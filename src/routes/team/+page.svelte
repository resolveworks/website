<script>
  import business from '$lib/data/business.json';
  import { team } from '$lib/data/team.js';
  import { SITE_DESCRIPTIONS, SITE_URL, pageTitle } from '$lib/site.js';
  import { organization, people } from '$lib/schema.js';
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

  <main class="section">
    <div>
      <h1>Our team</h1>
      <p class="lead">
        We’re Ada and Johan, partners at Resolve. We often teach together. At
        <a href="https://resolveworks.github.io/dataharvest2026/">Dataharvest</a> we tackled a question we both run into:
        how do you find documents about the same thing when the authors use different words?
      </p>
    </div>

    {#each team as partner}
      <section class="profile">
        <img class="portrait" src={partner.avatar} alt={partner.name} width="800" height="800" />
        <div>
          <h2>{partner.name}</h2>
          <p class="role">{partner.jobTitle}</p>
          <p>{partner.bio}</p>
          <h3>Selected work</h3>
          <dl>
            {#each partner.work as [project, contribution]}
              <dt>{project}</dt>
              <dd>{contribution}</dd>
            {/each}
          </dl>
          <p>
            {#each Object.entries(partner.links) as [label, url], index}
              {#if index > 0} &nbsp;·&nbsp; {/if}
              <a href={url}>{label}</a>
            {/each}
          </p>
        </div>
      </section>
    {/each}

    <section class="contact">
      <h2>Get in touch</h2>
      <a href={`mailto:${business.email}`}>{business.email}</a>
    </section>
  </main>
</div>

<JsonLd data={teamPage} />
