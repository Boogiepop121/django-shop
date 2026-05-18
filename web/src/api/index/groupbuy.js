import { get, post } from '/@/utils/http/axios';
const listApi = async (params = {}) => get({ url: '/myapp/index/groupbuy/list', params, data: {}, headers: {} });
const teamListApi = async (params = {}) => get({ url: '/myapp/index/groupbuy/team/list', params, data: {}, headers: {} });
const startApi = async (data) => post({ url: '/myapp/index/groupbuy/start', data, headers: {} });
const joinApi = async (data) => post({ url: '/myapp/index/groupbuy/join', data, headers: {} });
export { listApi, teamListApi, startApi, joinApi };
//# sourceMappingURL=groupbuy.js.map