import { renderProjects } from './components/projects.js';

export function renderApp(root) {
  const projects = [];

  root.innerHTML = `
    <header class="site-header" id="home">
      <a class="site-header__brand" href="#home" aria-label="Ngesihle Dlamini home">ND</a>
      <button class="site-header__menu-toggle" type="button" aria-expanded="false" aria-controls="main-navigation" aria-label="Open navigation">
        <span aria-hidden="true">Menu</span>
      </button>
      <nav class="site-header__navigation" id="main-navigation" aria-label="Main navigation">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a href="#education">Education</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>

    <section class="hero" aria-labelledby="hero-title">
      <p class="eyebrow">Computer &amp; Data Scientist</p>
      <h1 id="hero-title">Ngesihle Dlamini.</h1>
      <p class="hero__headline">Aspiring Computer & Data Scientist</p>
      <p class="hero__meta">Level 100 Computer Science student at Academic City University, Ghana.</p>
      <p class="hero__intro">I build user-centred digital tools, from websites to data-driven solutions, that solve everyday problems for people and small businesses. I am from Eswatini, and I use computer science and data science to turn everyday problems into simple solutions.</p>
      <div class="hero__actions">
        <a class="button" href="#projects">View Projects</a>
        <a class="button button--secondary" href="#contact">Get in Touch</a>
      </div>
    </section>

    <section class="about-section" id="about" aria-labelledby="about-title">
      <div class="about-section__heading">
        <p class="eyebrow">About</p>
        <h2 id="about-title">A little about me.</h2>
      </div>
      <div class="about-section__content">
        <p>I am Ngesihle Sizwangaye Dlamini, a Computer Science student at Academic City University, from the Kingdom of Eswatini. My studies have deepened my interest in how technology, data and intelligent systems can be used to understand practical problems and help solve them thoughtfully.</p>
        <p>My work is driven by one question: how can technology solve an everyday problem for the person who actually faces it? That is why I start with how a business really operates before I design anything, and why I am interested in the data behind it, such as which products sell and when, so that business owners can make better-informed decisions.</p>
      </div>
    </section>

    <section class="skills-section" id="skills" aria-labelledby="skills-title">
      <div class="skills-section__intro">
        <p class="eyebrow">Technical skills</p>
        <h2 id="skills-title">Technologies and tools I work with.</h2>
        <p>My technical interests span programming, web development, productivity and creative tools. I enjoy exploring different technologies and building a strong foundation for solving practical problems.</p>
      </div>
      <div class="skills-grid">
        <article class="skill-category">
          <h3>Web Development</h3>
          <ul class="skill-list">
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
          </ul>
        </article>
        <article class="skill-category">
          <h3>Programming</h3>
          <ul class="skill-list">
            <li>Python</li>
          </ul>
        </article>
        <article class="skill-category">
          <h3>Office Productivity</h3>
          <ul class="skill-list">
            <li>Microsoft Excel</li>
            <li>Microsoft Word</li>
            <li>Microsoft PowerPoint</li>
          </ul>
        </article>
        <article class="skill-category">
          <h3>Design and Creative Tools</h3>
          <ul class="skill-list">
            <li>Canva</li>
            <li>Adobe Photoshop</li>
            <li>GIMP</li>
            <li>Figma</li>
            <li>CapCut</li>
          </ul>
        </article>
        <article class="skill-category">
          <h3>Development Tools</h3>
          <ul class="skill-list">
            <li>Visual Studio Code (VS Code)</li>
          </ul>
        </article>
      </div>
    </section>

    <section class="projects-section" id="projects" aria-labelledby="projects-title">
      <div class="projects-section__intro">
        <p class="eyebrow">Featured projects</p>
        <h2 id="projects-title">Selected projects.</h2>
        <p>A collection of projects, experiments and practical work that reflect my interests in technology, problem-solving and continuous learning.</p>
      </div>
      <div class="projects-grid" id="projects-list">
        ${renderProjects(projects)}
      </div>
    </section>

    <section class="experience-section" id="experience" aria-labelledby="experience-title">
      <div class="experience-section__intro">
        <p class="eyebrow">Experience</p>
        <h2 id="experience-title">Experience &amp; leadership.</h2>
        <p>Through professional roles, campus responsibilities and volunteer initiatives, I have had opportunities to contribute, collaborate and develop my leadership experience.</p>
      </div>

      <div class="experience-groups">
        <div class="experience-group">
          <h3>Professional &amp; Campus Roles</h3>
          <ol class="experience-list">
            <li class="experience-entry">
              <h4>Gym Manager</h4>
              <p>African Leadership Academy Campus Job Program</p>
              <time>2025–2026</time>
            </li>
            <li class="experience-entry">
              <h4>CEO's Office Student Ambassador</h4>
              <p>African Leadership Academy</p>
              <time>2025–2026</time>
            </li>
            <li class="experience-entry">
              <h4>Finance Manager</h4>
              <p>Imphilo Student Enterprise at African Leadership Academy</p>
              <time>2025–2026</time>
            </li>
            <li class="experience-entry">
              <h4>Residential Assistant</h4>
              <p>African Leadership Academy</p>
              <time>2025–2026</time>
            </li>
            <li class="experience-entry">
              <h4>Economics Study Coach</h4>
              <p>African Leadership Academy Campus Job Program</p>
              <time>2025</time>
            </li>
            <li class="experience-entry">
              <h4>Sports and Recreation Intern</h4>
              <p>African Leadership Academy Campus Job Program</p>
              <time>2024–2025</time>
            </li>
          </ol>
        </div>

        <div class="experience-group">
          <h3>Volunteering &amp; Leadership</h3>
          <ol class="experience-list">
            <li class="experience-entry">
              <h4>Volunteer Staff</h4>
              <p>Merck Life Science</p>
              <time>2025</time>
            </li>
            <li class="experience-entry">
              <h4>Facilitator and Finance Manager</h4>
              <p>BUILD-IN-A-BOX Camp</p>
              <time>2025</time>
            </li>
            <li class="experience-entry">
              <h4>Volunteer Motivational Speaker</h4>
              <p>Young Climber Eswatini</p>
              <time>2024</time>
            </li>
          </ol>
        </div>
      </div>
    </section>

    <section class="education-section" id="education" aria-labelledby="education-title">
      <div class="education-section__intro">
        <p class="eyebrow">Education</p>
        <h2 id="education-title">Education and learning.</h2>
      </div>
      <div class="education-list">
        <article class="education-entry education-entry--current">
          <div class="education-entry__heading">
            <p class="education-entry__status">Currently studying</p>
            <h3>Academic City University — Ghana</h3>
          </div>
          <div class="education-entry__details">
            <p>Bachelor of Science (BSc) in Computer Science.</p>
            <time>2026 - 2030</time>
          </div>
        </article>
        <article class="education-entry">
          <div class="education-entry__heading">
            <p class="education-entry__status">Completed</p>
            <h3>African Leadership Academy — South Africa</h3>
          </div>
          <div class="education-entry__details">
            <p>Cambridge International AS &amp; A Levels. (CAIE)</p>
            <time>Graduated 2026</time>
          </div>
        </article>
        <article class="education-entry">
          <div class="education-entry__heading">
            <p class="education-entry__status">Completed</p>
            <h3>Manzini Nazarene High School — Eswatini</h3>
          </div>
          <div class="education-entry__details">
            <p>Eswatini General Certificate of Secondary Education (EGCSE).</p>
            <time>Graduated 2023</time>
          </div>
        </article>
      </div>
    </section>

    <footer class="site-footer" id="contact">
      <span>© ${new Date().getFullYear()} Ngesihle Dlamini</span>
      <a href="#home">Back to top</a>
    </footer>
  `;

  setupMobileNavigation(root);
}

function setupMobileNavigation(root) {
  const menuToggle = root.querySelector('.site-header__menu-toggle');
  const navigation = root.querySelector('#main-navigation');
  const navigationLinks = navigation.querySelectorAll('a');

  const setMenuState = (isOpen) => {
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    navigation.classList.toggle('is-open', isOpen);
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    setMenuState(!isOpen);
  });

  navigationLinks.forEach((link) => {
    link.addEventListener('click', () => setMenuState(false));
  });

  root.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setMenuState(false);
      menuToggle.focus();
    }
  });
}
