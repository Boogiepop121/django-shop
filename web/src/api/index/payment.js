import { get, post } from '/@/utils/http/axios';
const listApi = async (params) => get({ url: '/myapp/index/payment/list', params, data: {}, headers: {} });
const createApi = async (data) => post({ url: '/myapp/index/payment/create', data, headers: {} });
const payApi = async (params, data = {}) => post({ url: '/myapp/index/payment/pay', params, data, headers: {} });
export { listApi, createApi, payApi };
//# sourceMappingURL=payment.js.map