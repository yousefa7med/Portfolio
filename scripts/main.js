import { loadPortfolioData } from './data-loader.js';
import { initTheme } from './theme.js';
import { initNavigation } from './navigation.js';
import { initHeroScene } from './hero-scene.js';
import { initMotion } from './motion.js';
import {
  renderNavigation,
  renderHero,
  renderAbout,
  renderCapabilities,
  renderProjects,
  renderEngineering,
  renderExperience,
  renderContact
} from './renderers.js';

async function bootstrap() {
  const { data, errors } = await loadPortfolioData();

  if (errors.length) {
    console.warn('Some portfolio data files could not be loaded:', errors);
  }

  initTheme(data.navigation?.themeToggle);
  renderNavigation(data.navigation);
  initNavigation();

  renderHero(data.profile);
  renderAbout(data.profile);
  renderCapabilities(data.skills);
  renderProjects(data.projects);
  renderEngineering(data.skills);
  renderExperience(data.experience, data.education, data.certifications);
  renderContact(data.contact, data.social, data.navigation);

  initHeroScene();
  initMotion();
}

bootstrap().catch((err) => {
  console.error('Portfolio initialization failed:', err);
});
