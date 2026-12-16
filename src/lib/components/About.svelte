<script>
  import Features from '$lib/components/Features.svelte';
  import business from '$lib/data/business.json';
  import { team } from '$lib/data/team.js';
</script>

<Features columns={2}>
  {#each team as partner}
    <li>
      <img class="portrait" src={partner.avatar} alt={partner.name} width="800" height="800" loading="lazy" />
      <h3>{partner.name}</h3>
      <p><b>{partner.jobTitle}</b></p>
      <p>{partner.intro}</p>
    </li>
  {/each}
</Features>
<address>
  <a href="/team/">Meet the team <span aria-hidden="true">→</span></a> ·
  <a href={`mailto:${business.email}`}>{business.email}</a>
</address>
