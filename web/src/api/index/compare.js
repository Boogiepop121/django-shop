import { get, post } from '/@/utils/http/axios';
const listApi = async (params) => get({ url: '/myapp/index/compare/list', params, data: {}, headers: {} });
const addApi = async (data) => post({ url: '/myapp/index/compare/add', data, headers: {} });
const deleteApi = async (params) => post({ url: '/myapp/index/compare/delete', params, headers: {} });
export { listApi, addApi, deleteApi };
//# sourceMappingURL=compare.js.map