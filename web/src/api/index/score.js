import { get, post } from '/@/utils/http/axios';
const productListApi = async (params = {}) => get({ url: '/myapp/index/score/product/list', params, data: {}, headers: {} });
const logListApi = async (params) => get({ url: '/myapp/index/score/log/list', params, data: {}, headers: {} });
const exchangeListApi = async (params) => get({ url: '/myapp/index/score/exchange/list', params, data: {}, headers: {} });
const exchangeApi = async (data) => post({ url: '/myapp/index/score/exchange', data, headers: {} });
export { productListApi, logListApi, exchangeListApi, exchangeApi };
//# sourceMappingURL=score.js.map