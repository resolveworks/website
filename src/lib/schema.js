// Shared structured-data nodes, so every page's JSON-LD resolves to the same
// entities via their @ids. Homepage declares them; article pages reference them.
import business from '$lib/data/business.json';
import { ada, johan } from '$lib/data/team.js';
import { SITE_NAME, SITE_URL, SITE_DESCRIPTIONS } from '$lib/site.js';

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export const adaPerson = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#ada`,
  name: ada.name,
  jobTitle: ada.jobTitle,
  image: SITE_URL + ada.avatar,
  url: ada.links['Personal site'],
  sameAs: [ada.links.LinkedIn, ada.github]
};

export const johanPerson = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: johan.name,
  alternateName: [johan.fullName],
  jobTitle: johan.jobTitle,
  image: SITE_URL + johan.avatar,
  url: johan.links.LinkedIn,
  sameAs: [johan.links.GitHub, johan.mastodon, johan.devto, johan.medium]
};

export const people = [adaPerson, johanPerson];

// Organization, not ProfessionalService: schema.org deprecated the latter as a
// catch-all. A remote consultancy has no customer-facing premises, so
// LocalBusiness (and its priceRange/openingHours) would be wrong too.
export const organization = {
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: SITE_NAME,
  alternateName: ['resolve.works'],
  legalName: business.legalName,
  description: SITE_DESCRIPTIONS.home,
  url: `${SITE_URL}/`,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/logo.png`,
    width: 512,
    height: 512
  },
  email: business.email,
  foundingDate: business.foundingDate,
  identifier: {
    '@type': 'PropertyValue',
    propertyID: 'Estonian registry code',
    value: business.registryCode
  },
  vatID: business.vat,
  address: { '@type': 'PostalAddress', ...business.postalAddress },
  location: { '@type': 'Country', name: business.operatingCountry },
  founder: { '@id': johanPerson['@id'] },
  member: people.map((person) => ({ '@id': person['@id'] })),
  sameAs: [business.githubOrg, business.bluesky, business.register.url],
  knowsAbout: [
    'Research and Development',
    'Data Journalism',
    'Investigative Journalism',
    'Software Engineering',
    'Data Engineering',
    'Artificial Intelligence',
    'Open Data',
    'Information Retrieval',
    'Fact-checking'
  ]
};

export const website = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  alternateName: ['resolve.works'],
  inLanguage: 'en',
  publisher: { '@id': ORGANIZATION_ID }
};
