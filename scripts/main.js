import { loadPortfolioData } from './data-loader.js';
import { initTheme } from './theme.js';
import { initNavigation } from './navigation.js';
import { initMotion } from './motion.js';
import { initCaseStudyDialog } from './case-study.js';
import {
  renderNavigation,
  renderHero,
  renderPhilosophy,
  renderProjects,
  renderCapabilities,
  renderExperience,
  renderEducationAndCertifications,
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

  const { openDialog } = initCaseStudyDialog();

  renderHero(data.profile);
  renderPhilosophy(data.philosophy);
  renderProjects(data.projects, openDialog);
  renderCapabilities(data.skills);
  renderExperience(data.experience);
  renderEducationAndCertifications(data.education, data.certifications);
  renderContact(data.contact, data.social);

  initMotion();
}

bootstrap().catch((err) => {
  console.error('Portfolio initialization failed:', err);
});
