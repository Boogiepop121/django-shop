import { get, post } from '/@/utils/http/axios';
const listApi = async (params) => get({ url: '/myapp/index/cart/list', params, data: {}, headers: {} });
const addApi = async (data) => post({ url: '/myapp/index/cart/add', data, headers: {} });
const updateApi = async (params, data) => post({ url: '/myapp/index/cart/update', params, data, headers: {} });
const deleteApi = async (params) => post({ url: '/myapp/index/cart/delete', params, headers: {} });
const clearApi = async (data) => post({ url: '/myapp/index/cart/clear', data, headers: {} });
const settleApi = async (params) => get({ url: '/myapp/index/cart/settle', params, data: {}, headers: {} });
export { listApi, addApi, updateApi, deleteApi, clearApi, settleApi };
//# sourceMappingURL=cart.js.map