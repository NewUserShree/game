import { newsClient, getCached } from './axiosClient';

const get = (url, params = {}) => getCached(newsClient, { url, params }).then((r) => r.data);

export const newsApi = {
  getFootballNews: (params = {}) =>
    get('/search', { q: 'football OR soccer', lang: 'en', max: 10, ...params }),

  getTrendingNews: (params = {}) =>
    get('/top-headlines', { topic: 'sports', lang: 'en', max: 6, ...params }),
};
