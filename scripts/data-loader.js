const DATA_FILES = {
  profile: 'data/profile.json',
  navigation: 'data/navigation.json',
  philosophy: 'data/philosophy.json',
  projects: 'data/projects.json',
  skills: 'data/skills.json',
  experience: 'data/experience.json',
  education: 'data/education.json',
  certifications: 'data/certifications.json',
  contact: 'data/contact.json',
  social: 'data/social.json'
};

async function fetchJson(path) {
  const response = await fetch(path, { headers: { Accept: 'application/json' } });
  if (!response.ok) {
    throw new Error(`Failed to load ${path}: HTTP ${response.status}`);
  }
  return response.json();
}

export async function loadPortfolioData() {
  const entries = Object.entries(DATA_FILES);
  const results = await Promise.allSettled(entries.map(([, path]) => fetchJson(path)));

  const data = {};
  const errors = [];

  entries.forEach(([key, path], index) => {
    const result = results[index];
    if (result.status === 'fulfilled') {
      data[key] = result.value;
    } else {
      data[key] = null;
      errors.push({ key, path, reason: result.reason?.message || 'Unknown error' });
    }
  });

  return { data, errors };
}
