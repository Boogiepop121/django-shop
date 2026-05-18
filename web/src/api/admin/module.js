import { get, post } from '/@/utils/http/axios';
const listApi = async (url, params = {}) => get({ url, params, data: {}, headers: {} });
const createApi = async (url, data) => post({ url, data, headers: { 'Content-Type': 'multipart/form-data;charset=utf-8' } });
const updateApi = async (url, params, data) => post({ url, params, data, headers: { 'Content-Type': 'multipart/form-data;charset=utf-8' } });
const deleteApi = async (url, params) => post({ url, params, headers: {} });
const actionApi = async (url, params = {}, data = {}) => post({ url, params, data, headers: {} });
export { listApi, createApi, updateApi, deleteApi, actionApi };
//# sourceMappingURL=module.js.map