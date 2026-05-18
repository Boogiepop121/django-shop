import { get, post } from '/@/utils/http/axios';
const listApi = async (params = {}) => get({ url: '/myapp/index/seckill/list', params, data: {}, headers: {} });
const buyApi = async (data) => post({ url: '/myapp/index/seckill/buy', data, headers: {} });
export { listApi, buyApi };
//# sourceMappingURL=seckill.js.map