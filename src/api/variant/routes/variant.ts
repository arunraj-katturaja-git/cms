import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::variant.variant', {
  config: {
    find: {
      auth: false,
    },
    findOne: {
      auth: false,
    },
  },
});
