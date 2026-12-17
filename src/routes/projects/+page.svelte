<script>
  import { SITE_URL, SITE_DESCRIPTIONS, pageTitle } from '$lib/site.js';
  import Seo from '$lib/components/Seo.svelte';
  import Hero from '$lib/components/Hero.svelte';
  import Features from '$lib/components/Features.svelte';
  import Visualization from '$lib/components/Visualization.svelte';
  import JsonLd from '$lib/components/JsonLd.svelte';

  const projectsPage = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Our projects',
    description: SITE_DESCRIPTIONS.projects,
    url: `${SITE_URL}/projects/`
  };
</script>

<Seo
  title={pageTitle('Our projects')}
  socialTitle="Our projects"
  description={SITE_DESCRIPTIONS.projects}
  ogImage={`${SITE_URL}/og/projects.png`}
/>

<div class="projects-page">
  <div class="visualization-container">
    <Visualization embeddingsKey="projects" />
  </div>

  <main>
    <Hero title="Our projects" size="small" />

    <section id="everypolitician" class="section section-light">
      <h2>Every<wbr />Politician</h2>
      <p>
        Who was in office when a contract was signed? Today’s list of ministers won’t tell you. You need to know
        who held the post on a particular date, and where that information came from. That’s the problem we’re
        working on at <a href="https://www.opensanctions.org/">OpenSanctions</a>.
      </p>
      <Features columns={3}>
        <li>
          <h3>The website</h3>
          <p>
            We built <a href="https://everypolitician.org/">EveryPolitician.org</a> so you can look up a person and
            see the offices they’ve held, or start with an office and see who’s held it over time.
          </p>
        </li>
        <li>
          <h3>PoliLoom</h3>
          <p>
            When AI suggests a missing fact for Wikidata, <a href="https://loom.everypolitician.org/">PoliLoom</a>
            shows you the <a href="https://discuss.opensanctions.org/t/poliloom-loom-for-weaving-politicians-data/121/18">exact sentence</a>
            it came from. You decide whether the evidence supports the claim before submitting it.
          </p>
        </li>
        <li>
          <h3>Research &amp; development</h3>
          <p>
            What happens when a new cabinet takes office and the old list disappears? We use
            <a href="https://github.com/opensanctions/pravda">Pravda</a> to save snapshots of web pages. With
            <a href="https://github.com/opensanctions/funes">Funes</a> we’re experimenting with reconstructing terms
            of office from passages in those sources.
          </p>
        </li>
      </Features>
      <p>
        <a href="https://discuss.opensanctions.org/t/funes-pravda-spider-for-discovering-politician-sources/322/6">Read the research log</a>
        · <a href="https://blog.wikimedia.de/2026/07/08/everypolitician-mit-wikidata/">Wikimedia Deutschland interview</a>
      </p>
    </section>

    <section id="data-frosch" class="section section-light">
      <h2>Data Frosch</h2>
      <p>
        Being the only person in a newsroom who works with data can be a lonely affair. Working freelance, even
        more so. Sometimes what you need is someone to look over your shoulder and tell you that, yes, that number
        does look a little strange.
      </p>
      <p>
        Data Frosch brings together journalists who might otherwise never meet. We’re exploring how technology can
        help them learn from each other.
      </p>
      <Features columns={3}>
        <li>
          <h3>Meeting people</h3>
          <p>
            Some of the most useful conversations happen around the coffee machine. How do you make room for those
            conversations when everyone works somewhere else?
          </p>
        </li>
        <li>
          <h3>Sharing knowledge</h3>
          <p>
            A lot of what we learn in our day-to-day work never makes it into a textbook. How do we make it easier
            to share that knowledge with others?
          </p>
        </li>
        <li>
          <h3>Learning together</h3>
          <p>
            Learning rarely happens in a single afternoon. You try something, get stuck, ask a question and try again.
            How do we help people stay connected throughout that process?
          </p>
        </li>
      </Features>
      <p><a href="https://datafrosch.fun/">Visit Data Frosch <span aria-hidden="true">↗</span></a></p>
    </section>

    <section id="insight" class="section section-light">
      <h2>Insight</h2>
      <p>
        Insight started in the newsroom at Follow the Money, where a single freedom of information request could
        land you with thousands of pages to read. With Insight you can ask a question about the documents and
        follow the citations in the answer back to the original passages.
      </p>
      <p>
        We’re exploring how journalists can work on a collection together while keeping the documents and search
        indexes on their own computers. Insight is a research project, not yet ready for production use.
      </p>
      <p><a href="https://github.com/resolveworks/insight">Follow Insight on GitHub</a></p>
    </section>

    <section id="pathfinder" class="section section-light">
      <h2>Pathfinder</h2>
      <p>
        We built Pathfinder so we could check a research agent’s work on a phone. Ask a question and it searches
        the web, reads pages and opens PDFs. Tap a search to see what turned up or open a page to see what the
        agent read.
      </p>
      <p>
        The Android app talks directly to the search and AI providers you choose. You can switch models halfway
        through a conversation.
      </p>
      <p><a href="https://usepathfinder.eu/">Get Pathfinder for Android</a></p>
    </section>

    <section id="scribe" class="section section-light">
      <h2>Scribe</h2>
      <p>
        We wanted to dictate a message on GrapheneOS without sending a recording anywhere. So we built a voice
        keyboard for Android. Switch to Scribe, speak and the text appears in the app you’re already using.
      </p>
      <p>
        Once you’ve downloaded a speech model, dictation works offline. Scribe keeps no transcript history.
      </p>
      <p><a href="https://github.com/resolveworks/scribe">Get Scribe on GitHub</a></p>
    </section>

    <section id="memex" class="section section-light">
      <h2>Memex</h2>
      <p>
        Who has the spare key? Someone knows, but the answer is buried in a group chat. Tell Memex once and
        anyone you share it with can ask later, even in a different language.
      </p>
      <p>
        We built Memex to remember the small things a group relies on. If nobody’s told it the answer yet,
        it can keep the question open until someone fills in the gap.
      </p>
      <p><a href="https://usememex.eu/">Try Memex</a></p>
    </section>
  </main>
</div>

<JsonLd data={projectsPage} />
