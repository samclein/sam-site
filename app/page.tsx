// Rebuilt from the server-rendered output of the retro preview deployment.
// The original page.tsx source couldn't be recovered, so the markup and class
// names here match what that deployment rendered.

const chapters = [
  { id: "profile", label: "Home" },
  { id: "experience", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "College" },
  { id: "interests", label: "Interests" },
];

const emblems = [
  "Irish harp",
  "Irish flag",
  "European flag",
  "County Limerick flag",
];

const teamSize = 6;

const workflow = [
  {
    icon: "create",
    title: "Create an app",
    text: "Deploy a new web app in minutes.",
  },
  {
    icon: "test",
    title: "Test in browsers",
    text: "Run Playwright checks when apps deploy.",
  },
  {
    icon: "ship",
    title: "Ship changes",
    text: "Track releases and scan for vulnerable dependencies.",
  },
];

type Project = { icon: string; title: string; tools?: string };

const projectBoards: {
  id: string;
  title: string;
  projects: Project[];
}[] = [
  {
    id: "data-license",
    title: "Bloomberg Data License",
    projects: [
      {
        icon: "marketplace",
        title: "Full-stack marketplace for financial data",
        tools: "Python · React · Node.js · Comdb2",
      },
      {
        icon: "ingestion",
        title: "Distributed search ingestion pipeline",
        tools: "Apache Kafka · Comdb2 · Apache Solr · Python",
      },
      {
        icon: "search",
        title: "Search backend with query optimisation",
        tools: "Python · FastAPI · Matomo · Jupyter Notebook",
      },
      {
        icon: "federation",
        title: "Introduced Module Federation to split a monolithic frontend",
      },
    ],
  },
  {
    id: "web-devx",
    title: "Bloomberg Web DevX",
    projects: [
      {
        icon: "testing",
        title: "End-to-end testing platform for the web",
        tools: "Docker · Jenkins · Playwright · Groovy",
      },
      {
        icon: "checks",
        title: "Post-deployment checks for web apps",
        tools: "Docker · Jenkins · Node.js · PostgreSQL · React",
      },
      {
        icon: "deploy",
        title: "Automated web deployments",
        tools: "Node.js · PostgreSQL · React",
      },
      {
        icon: "sbom",
        title: "SBOM publishing and deployment tracking",
        tools: "Python · Node.js · Apache Kafka",
      },
      {
        icon: "templates",
        title: "Self-service UI for web app scaffolding and templates",
        tools: "React · Node.js · Cookiecutter · PostgreSQL",
      },
    ],
  },
];

const skillBranches = [
  {
    label: "Outdoors",
    skills: [
      { id: "skiing", label: "Skiing" },
      { id: "hiking", label: "Hiking" },
      { id: "cycling", label: "Cycling" },
    ],
  },
  {
    label: "Sport",
    skills: [
      { id: "racing", label: "Formula 1" },
      { id: "rugby", label: "Rugby" },
    ],
  },
];

const skillCount = skillBranches.reduce((n, b) => n + b.skills.length, 0);

function PlatformPlayer() {
  return (
    <div className="player platform-player" aria-hidden="true">
      <div className="avatar-sprite" />
    </div>
  );
}

export default function Home() {
  return (
    <main className="journey" id="top">
      <a className="skip-link" href="#profile">
        Skip to résumé
      </a>
      <nav className="chapter-nav" aria-label="Résumé sections">
        {chapters.map(({ id, label }) => (
          <a key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
      </nav>

      <div className="game" data-game aria-hidden="true">
        <div className="sun" />
      </div>
      <div className="player travelling-player" aria-hidden="true">
        <div className="avatar-sprite running" />
        <div className="avatar-sprite airborne" />
      </div>

      <section className="landing" id="profile" data-stop tabIndex={-1}>
        <PlatformPlayer />
        <div className="ambient" aria-hidden="true">
          <span className="cloud" />
          <span className="cloud" />
          <span className="birds" />
        </div>
        <div className="landing-content profile-sign">
          <h1>Sam Clein</h1>
          <p>Engineering Team Lead at Bloomberg</p>
        </div>
      </section>

      <section
        className="landing"
        id="route"
        data-stop
        data-nav="profile"
        tabIndex={-1}
      >
        <PlatformPlayer />
        <div className="map-stop">
          <h2>Where I come from</h2>
          <figure
            className="atlantic"
            aria-label="Travel from Limerick to New York"
          >
            <div className="map-art" aria-hidden="true" />
            <span className="map-plane" aria-hidden="true" />
            <span className="map-label map-new-york">New York, NY</span>
            <span className="map-label map-limerick">Limerick, Ireland</span>
          </figure>
          <ul
            className="route-emblems"
            aria-label="Symbols of home"
            role="list"
          >
            {emblems.map((emblem) => (
              <li key={emblem}>
                <span className="emblem" aria-hidden="true" />
                <span className="sr-only">{emblem}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="landing" id="experience" data-stop tabIndex={-1}>
        <PlatformPlayer />
        <div className="scene-props" aria-hidden="true">
          <span className="office-plane" />
          <span className="printer-page" />
          <span className="office-glint" />
        </div>
        <div className="landing-content">
          <h2>My team</h2>
          <p>
            I lead <strong>{teamSize} engineers</strong> on Bloomberg’s Web
            Developer Experience team.
          </p>
          <p className="career-since">
            I’ve worked in engineering since{" "}
            <time dateTime="2021-08">August 2021</time>.
          </p>
        </div>
      </section>

      <section
        className="landing"
        id="testing"
        data-stop
        data-nav="experience"
        tabIndex={-1}
      >
        <PlatformPlayer />
        <div className="scene-props" aria-hidden="true">
          <span className="release-packet" />
          <span className="release-light" />
        </div>
        <div className="landing-content">
          <h2>What we do</h2>
          <p>We build tools that help Bloomberg engineers ship web apps.</p>
          <ol className="dev-workflow" role="list">
            {workflow.map(({ icon, title, text }) => (
              <li key={icon}>
                <span
                  className="workflow-icon"
                  data-icon={icon}
                  aria-hidden="true"
                />
                <strong>{title}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ol>
          <div className="testing-scale">
            <p>
              <strong>61+ websites</strong> use our testing tools.
            </p>
            <p>
              We run about <strong>1 million browser tests</strong> a month.
            </p>
          </div>
        </div>
      </section>

      <section className="landing" id="projects" data-stop tabIndex={-1}>
        <PlatformPlayer />
        <div className="landing-content project-index">
          <h2>Stuff I’ve worked on</h2>
          <div className="project-boards">
            {projectBoards.map((board) => (
              <section
                key={board.id}
                className="project-board"
                aria-labelledby={board.id}
              >
                <h3 id={board.id}>{board.title}</h3>
                <ul role="list">
                  {board.projects.map((project) => (
                    <li key={project.icon} className="project-entry">
                      <span
                        className="project-icon"
                        data-icon={project.icon}
                        aria-hidden="true"
                      />
                      <div>
                        <h4>{project.title}</h4>
                        {project.tools && (
                          <span className="project-tools">{project.tools}</span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="landing" id="education" data-stop tabIndex={-1}>
        <PlatformPlayer />
        <div className="ambient" aria-hidden="true">
          <span className="leaf" />
          <span className="leaf" />
          <span className="tree" />
        </div>
        <div className="landing-content study">
          <h2>What I studied</h2>
          <div className="degree">
            <span className="ucd-crest" aria-hidden="true" />
            <div>
              <h3>University College Dublin</h3>
              <p className="degree-title">BSc in Economics &amp; Finance</p>
              <p>First Class Honours</p>
            </div>
          </div>
          <p>I’m a self-taught engineer.</p>
        </div>
      </section>

      <section className="landing" id="interests" data-stop tabIndex={-1}>
        <PlatformPlayer />
        <div className="ambient" aria-hidden="true">
          <span className="snow" />
          <span className="snow" />
        </div>
        <div className="trail">
          <h2>Off the clock</h2>
          <div
            className="skill-tree"
            data-unlocked={`${skillCount}/${skillCount}`}
          >
            <p className="skill-root">
              <span className="skill-star" aria-hidden="true" />
              Free time
            </p>
            <ul className="skill-branches" role="list">
              {skillBranches.map((branch, b) => (
                <li
                  key={branch.label}
                  className="skill-branch"
                  style={
                    {
                      "--count": branch.skills.length,
                      "--branch": b,
                    } as React.CSSProperties
                  }
                >
                  <span className="branch-node">{branch.label}</span>
                  <ul className="skill-nodes" role="list">
                    {branch.skills.map(({ id, label }, i) => (
                      <li
                        key={id}
                        className="skill-node"
                        data-interest={id}
                        style={
                          {
                            "--step":
                              skillBranches
                                .slice(0, b)
                                .reduce((n, x) => n + x.skills.length, 0) + i,
                          } as React.CSSProperties
                        }
                      >
                        <span
                          className="interest-icon"
                          data-icon={id}
                          aria-hidden="true"
                        />
                        {label}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        className="landing"
        id="cabin"
        data-stop
        data-nav="interests"
        tabIndex={-1}
      >
        <h2 className="sr-only">Log cabin</h2>
        <div className="night-sky" aria-hidden="true">
          <span className="moon" />
          <span className="bat" />
          <span className="bat" />
          <span className="shooting-star" />
          <span className="shooting-star" />
        </div>
        <PlatformPlayer />
        <span className="fire" aria-hidden="true" />
        <footer>
          <a href="https://github.com/samclein">GitHub</a>
          <a className="return-link" href="#top">
            <span aria-hidden="true">↑</span> Back to top
          </a>
        </footer>
      </section>

      <script src="/world/scroll.js" defer />
    </main>
  );
}
