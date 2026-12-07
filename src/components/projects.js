const EMPTY_STATE_MESSAGE = 'Projects will be added here soon. Check back for updates.';

export function renderProjects(projects = []) {
  if (!Array.isArray(projects) || projects.length === 0) {
    return `<p class="projects-empty-state">${EMPTY_STATE_MESSAGE}</p>`;
  }

  return projects.map(renderProjectCard).join('');
}

function renderProjectCard(project = {}) {
  const title = escapeHtml(project.title || 'Untitled project');
  const description = project.description ? `<p class="project-card__description">${escapeHtml(project.description)}</p>` : '';
  const coverImage = isValidUrl(project.cover_image_url)
    ? `<img class="project-card__image" src="${escapeHtml(project.cover_image_url)}" alt="${title} cover image" loading="lazy">`
    : '<div class="project-card__image-placeholder" aria-hidden="true"></div>';
  const technologies = renderTechnologies(project.technologies);
  const links = renderProjectLinks(project);

  return `
    <article class="project-card">
      <div class="project-card__media">${coverImage}</div>
      <div class="project-card__body">
        <h3>${title}</h3>
        ${description}
        ${technologies}
        ${links}
      </div>
    </article>
  `;
}

function renderTechnologies(technologies) {
  if (!Array.isArray(technologies) || technologies.length === 0) {
    return '';
  }

  const labels = technologies
    .filter((technology) => typeof technology === 'string' && technology.trim())
    .map((technology) => `<li>${escapeHtml(technology)}</li>`)
    .join('');

  return labels ? `<ul class="project-card__technologies" aria-label="Technologies used">${labels}</ul>` : '';
}

function renderProjectLinks(project) {
  const links = [];

  if (isValidUrl(project.github_url)) {
    links.push(`<a class="project-card__link" href="${escapeHtml(project.github_url)}" target="_blank" rel="noopener noreferrer">View GitHub repository<span aria-hidden="true"> ↗</span></a>`);
  }

  if (isValidUrl(project.live_url)) {
    links.push(`<a class="project-card__link" href="${escapeHtml(project.live_url)}" target="_blank" rel="noopener noreferrer">View live demonstration<span aria-hidden="true"> ↗</span></a>`);
  }

  return links.length ? `<div class="project-card__links">${links.join('')}</div>` : '';
}

function isValidUrl(value) {
  if (typeof value !== 'string' || !value.trim()) {
    return false;
  }

  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}
