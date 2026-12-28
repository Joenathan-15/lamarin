import linkedinLogo from '../assets/onboarding/portal-one.png';
import jobStreetLogo from '../assets/onboarding/portal-two.png';
import glintsLogo from '../assets/onboarding/portal-three.png';

export type JobPortal = {
  id: string;
  name: string;
  url: string;
  logo?: string;
  mark?: string;
};

export const jobPortals: JobPortal[] = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    url: 'https://linkedin.com',
    logo: linkedinLogo,
  },
  {
    id: 'jobstreet',
    name: 'JobStreet',
    url: 'https://jobstreet.com',
    logo: jobStreetLogo,
  },
  { id: 'glints', name: 'Glints', url: 'https://glints.com', logo: glintsLogo },
  { id: 'indeed', name: 'Indeed', url: 'https://indeed.com', mark: 'Indeed' },
  { id: 'seek', name: 'SEEK', url: 'https://seek.com', mark: 'SEEK' },
  {
    id: 'glassdoor',
    name: 'Glassdoor',
    url: 'https://glassdoor.com',
    mark: 'glassdoor',
  },
  {
    id: 'google-jobs',
    name: 'Google Jobs',
    url: 'https://google.com/search?q=jobs',
    mark: 'Google Jobs',
  },
  { id: 'monster', name: 'Monster', url: 'https://monster.com', mark: 'M' },
  {
    id: 'ziprecruiter',
    name: 'ZipRecruiter',
    url: 'https://ziprecruiter.com',
    mark: 'ZipRecruiter',
  },
];

const defaultFavoritePortalIds = ['jobstreet', 'linkedin', 'glints'];
const selectedPortalStorageKey = 'lamarin-selected-portals';

export function getFavoriteJobPortals(selectedPortalIds: string[]) {
  const favoritePortalIds = selectedPortalIds.length
    ? selectedPortalIds
    : defaultFavoritePortalIds;

  return jobPortals.filter((portal) => favoritePortalIds.includes(portal.id));
}

export function saveSelectedJobPortals(portalIds: string[]): void {
  window.localStorage.setItem(
    selectedPortalStorageKey,
    JSON.stringify(portalIds),
  );
}
