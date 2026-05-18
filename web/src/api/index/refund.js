import { get, post } from '/@/utils/http/axios';
const listApi = async (params) => get({ url: '/myapp/index/refund/list', params, data: {}, headers: {} });
const applyApi = async (data) => post({ url: '/myapp/index/refund/apply', data, headers: {} });
export { listApi, applyApi };
//# sourceMappingURL=refund.js.map