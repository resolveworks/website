<script>
  import '$lib/styles.css';
  import { SITE_NAME, formatAddress } from '$lib/site.js';
  import business from '$lib/data/business.json';
  import { ada, johan } from '$lib/data/team.js';

  let { children } = $props();
</script>

<nav>
  <a class="site-name" href="/">{SITE_NAME}</a>
</nav>

{@render children()}

<footer class="section">
  <a class="site-name" href="/">{SITE_NAME}</a>
  <section>
    <div>
      {#each business.taglines as tagline}
        <p>{tagline}</p>
      {/each}
    </div>
    <address>
      <dl>
        <dt>People</dt>
        <dd><a href="/people/">{ada.name} and {johan.name}</a></dd>
        <dt>GitHub</dt>
        <dd><a href={business.githubOrg}>{business.githubOrg}</a></dd>
        <dt>Email</dt>
        <dd><a href={`mailto:${business.email}`}>{business.email}</a></dd>
      </dl>
    </address>
    <address>
      <dl>
        <dt>Address</dt>
        <dd>{formatAddress(business.postalAddress)}</dd>
        <dt>VAT</dt>
        <dd>{business.vat}</dd>
        <dt>Register</dt>
        <dd><a href={business.register.url} target="_blank">{business.register.display}</a></dd>
      </dl>
      <p>{business.registrationNote}</p>
    </address>
  </section>
</footer>
