import authentication from './authentication/index.js';
import createLink from './creates/create_link.js';
import { findLink, listLinks, findClicks } from './searches/index.js';
import updateLinkModule, { updateVariants, deleteLink } from './creates/update_link.js';
import { listLinksTrigger } from './triggers/list_links.js';

export default {
  version: '1.0.0',
  platformVersion: '18.5.1',
  authentication,
  creates: {
    [createLink.key]: createLink,
    [updateLinkModule.key]: updateLinkModule,
    [updateVariants.key]: updateVariants,
    [deleteLink.key]: deleteLink,
  },
  searches: {
    [findLink.key]: findLink,
    [listLinks.key]: listLinks,
    [findClicks.key]: findClicks,
  },
  triggers: {
    [listLinksTrigger.key]: listLinksTrigger,
  },
};
