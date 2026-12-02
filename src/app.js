export function renderApp(root) {
  root.innerHTML = `
    <header class="site-header">
      <a class="site-header__brand" href="/" aria-label="Ngesihle Dlamini home">ND</a>
      <nav class="site-header__navigation" aria-label="Main navigation">
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>

    <section class="hero" aria-labelledby="hero-title">
      <p class="eyebrow">Portfolio foundation</p>
      <h1 id="hero-title">Ngesihle Dlamini</h1>
      <p class="hero__intro">A thoughtful, editorial portfolio experience is taking shape.</p>
    </section>

    <section class="content-placeholder" id="about" aria-labelledby="about-title">
      <p class="eyebrow">The next chapter</p>
      <h2 id="about-title">A clear foundation for meaningful work.</h2>
      <p>Public portfolio sections and the secure content management experience will be developed incrementally.</p>
    </section>

    <footer class="site-footer" id="contact">
      <span>© ${new Date().getFullYear()} Ngesihle Dlamini</span>
      <a href="#hero-title">Back to top</a>
    </footer>
  `;
}
