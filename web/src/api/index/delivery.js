import { get, post } from '/@/utils/http/axios';
const listApi = async (params) => get({ url: '/myapp/index/delivery/list', params, data: {}, headers: {} });
const receiveApi = async (data) => post({ url: '/myapp/index/delivery/receive', data, headers: {} });
export { listApi, receiveApi };
//# sourceMappingURL=delivery.js.map