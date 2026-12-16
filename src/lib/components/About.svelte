<script>
  import business from '$lib/data/business.json';
  import { team } from '$lib/data/team.js';
</script>

<div class="partners">
  {#each team as partner}
    <div>
      <img class="portrait" src={partner.avatar} alt={partner.name} width="800" height="800" loading="lazy" />
      <h3>{partner.name}</h3>
      <p class="role">{partner.jobTitle}</p>
      <p>{partner.intro}</p>
    </div>
  {/each}
</div>
<p class="team-links">
  <a href="/team/">Meet the team <span aria-hidden="true">→</span></a>
  <a href={`mailto:${business.email}`}>{business.email}</a>
</p>
