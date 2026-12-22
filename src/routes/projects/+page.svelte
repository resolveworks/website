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
    name: 'Projects',
    description: SITE_DESCRIPTIONS.projects,
    url: `${SITE_URL}/projects/`
  };
</script>

<Seo
  title={pageTitle('Projects')}
  socialTitle="Projects"
  description={SITE_DESCRIPTIONS.projects}
  ogImage={`${SITE_URL}/og/projects.png`}
/>

{#snippet projectLinks(name, label)}
  {@const slug = name.toLowerCase()}
  <p>
    <a href="https://use{slug}.eu/">{label} <span aria-hidden="true">↗</span></a>
    &nbsp;·&nbsp;
    <a href="https://github.com/resolveworks/{slug}" aria-label="{name} on GitHub">GitHub <span aria-hidden="true">↗</span></a>
  </p>
{/snippet}

<div class="projects-page">
  <div class="visualization-container">
    <Visualization embeddingsKey="projects" />
  </div>

  <main>
    <Hero title="Projects" size="small" />

    <section id="everypolitician" class="section section-light">
      <h2>Every<wbr />Politician</h2>
      <p>
        Who was in office when a contract was signed? Today’s list of ministers won’t tell you. You need to know
        who held the post on a particular date, and where that information came from. That’s the problem we’re
        working on at <a href="https://www.opensanctions.org/">OpenSanctions</a>.
      </p>
      <Features columns={3}>
        <li>
          <h3>Mapping political power</h3>
          <p>
            We built <a href="https://everypolitician.org/">EveryPolitician.org</a> so you can follow a politician’s
            career, or start with a political office and see who’s held it over time.
          </p>
          <p>
            <a href="https://tech-news.wikimedia.de/2026/07/20/everypolitician/">Read the Wikimedia interview <span aria-hidden="true">↗</span></a>
          </p>
        </li>
        <li>
          <h3>Checking the facts</h3>
          <p>
            With <a href="https://loom.everypolitician.org/">PoliLoom</a>, anyone can help improve the political
            data in Wikidata. AI suggests a missing fact and shows you exactly where it found it. You decide
            whether the evidence holds up.
          </p>
          <p>
            <a href="https://discuss.opensanctions.org/t/poliloom-loom-for-weaving-politicians-data/121">Read the development log <span aria-hidden="true">↗</span></a>
          </p>
        </li>
        <li>
          <h3>Weighing the evidence</h3>
          <p>
            How do you reconstruct the political history of the world from information scattered across the
            internet? We’re researching how to combine evidence from different sources, deal with contradictions
            and establish what we can trust.
          </p>
          <p>
            <a href="https://discuss.opensanctions.org/t/funes-pravda-spider-for-discovering-politician-sources/322">Read the research log <span aria-hidden="true">↗</span></a>
          </p>
        </li>
      </Features>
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
        A single freedom of information request can land you with thousands of pages of documents. Somewhere in
        those pages is the answer to a question you haven’t thought of asking yet.
      </p>
      <p>
        Insight started in the newsroom at Follow the Money. Today, we’re exploring how journalists can make
        sense of large collections of documents, together.
      </p>
      <Features columns={3}>
        <li>
          <h3>Finding a story</h3>
          <p>
            Where do you start when you have more documents than you could possibly read? Ask a question,
            explore the answers and see where your curiosity takes you.
          </p>
        </li>
        <li>
          <h3>Checking the facts</h3>
          <p>
            An answer is only as good as the evidence behind it. Follow along as the AI searches your documents,
            see what it reads and check its conclusions against the original passages.
          </p>
        </li>
        <li>
          <h3>Working together</h3>
          <p>
            Investigations rarely stay within the walls of a single newsroom. Your documents live on your
            computer and synchronise directly with your colleagues, wherever they are.
          </p>
        </li>
      </Features>
      <p>Insight is an ongoing research project.</p>
      {@render projectLinks('Insight', 'Explore Insight')}
    </section>

    <section class="section section-light">
      <Features columns={2}>
        <li id="pathfinder">
          <h2>Pathfinder</h2>
          <p>We quite like AI agents. We’re less fond of having to choose a favourite.</p>
          <p>
            Pathfinder is a research agent for Android. It searches the web, reads websites and opens documents on
            your behalf. You can follow along, inspect what it finds and take the conversation in a different direction.
          </p>
          <p>
            Bring your own search engine and language models. You can even change your mind halfway through a
            conversation.
          </p>
          {@render projectLinks('Pathfinder', 'Get Pathfinder for Android')}
        </li>
        <li id="memex">
          <h2>Memex</h2>
          <p>What if you could give anything a memory?</p>
          <p>
            A house could remember the last time the roof leaked. A garden could remember what grew well last summer.
            A project could remember why you decided against a perfectly reasonable idea three years ago.
          </p>
          <p>
            Memex is a memory you can talk to. Tell it what you know, ask it what it remembers. If it doesn’t know
            the answer, it can remember the question.
          </p>
          <p>Keep it to yourself, share it with other people, or give your AI agent the link.</p>
          {@render projectLinks('Memex', 'Try Memex')}
        </li>
        <li id="scribe">
          <h2>Scribe</h2>
          <p>We wanted a good voice keyboard for GrapheneOS. So we made one.</p>
          <p>
            Scribe lets you dictate text anywhere you would normally use a keyboard on your Android phone. Speech
            recognition runs entirely on the device. Nothing gets recorded, nothing gets sent anywhere, and it works
            just as well without an internet connection.
          </p>
          <p><a href="https://github.com/resolveworks/scribe">Get Scribe on GitHub <span aria-hidden="true">↗</span></a></p>
        </li>
      </Features>
    </section>
  </main>
</div>

<JsonLd data={projectsPage} />
