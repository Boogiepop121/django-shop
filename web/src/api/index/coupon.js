import { get, post } from '/@/utils/http/axios';
const listApi = async (params = {}) => get({ url: '/myapp/index/coupon/list', params, data: {}, headers: {} });
const myApi = async (params) => get({ url: '/myapp/index/coupon/my', params, data: {}, headers: {} });
const receiveApi = async (data) => post({ url: '/myapp/index/coupon/receive', data, headers: {} });
export { listApi, myApi, receiveApi };
//# sourceMappingURL=coupon.js.map