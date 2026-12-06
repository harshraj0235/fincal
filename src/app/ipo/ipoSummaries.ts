import { allIpoData } from '@/services/ipoApi';
import type { IpoSummary } from './ipo-hub/IpoHubClient';

const summarise = (status: IpoSummary['status']): IpoSummary[] =>
  allIpoData
    .filter((ipo) => ipo.status === status)
    .map(({ id, slug, name, type, status, closeDate, issueSize, priceBand, expectedGmp, expectedGmpPercentage, subscriptionStatus }) => ({
      id, slug, name, type, status, closeDate, issueSize, priceBand, expectedGmp, expectedGmpPercentage, subscriptionStatus,
    }));

/** Server-side: the fields the IPO hub list needs, grouped by status. */
export const ipoHubData = () => ({ open: summarise('Open'), upcoming: summarise('Upcoming'), closed: summarise('Closed') });
