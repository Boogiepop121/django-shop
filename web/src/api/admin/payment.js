import { get, post } from '/@/utils/http/axios';
const listApi = async (params = {}) => get({ url: '/myapp/admin/payment/list', params, data: {}, headers: {} });
const createApi = async (data) => post({ url: '/myapp/admin/payment/create', data, headers: { 'Content-Type': 'multipart/form-data;charset=utf-8' } });
const updateApi = async (params, data) => post({ url: '/myapp/admin/payment/update', params, data, headers: { 'Content-Type': 'multipart/form-data;charset=utf-8' } });
const deleteApi = async (params) => post({ url: '/myapp/admin/payment/delete', params, headers: {} });
export { listApi, createApi, updateApi, deleteApi };
//# sourceMappingURL=payment.js.map