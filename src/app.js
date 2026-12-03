export function renderApp(root) {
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
      <p class="hero__headline">Computer Science Student and Aspiring Data Scientist &amp; Business Intelligence Analyst</p>
      <p class="hero__meta">Level 100 Computer Science student at Academic City University, Ghana.</p>
      <p class="hero__intro">I am interested in building thoughtful technology and exploring data science, business intelligence, artificial intelligence and software development.</p>
      <div class="hero__actions">
        <a class="button" href="#projects">View Projects</a>
        <a class="button button--secondary" href="#contact">Get in Touch</a>
      </div>
    </section>

    <section class="content-placeholder" id="about" aria-labelledby="about-title">
      <p class="eyebrow">The next chapter</p>
      <h2 id="about-title">A clear foundation for meaningful work.</h2>
      <p>Public portfolio sections and the secure content management experience will be developed incrementally.</p>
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
