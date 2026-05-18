import { get, post } from '/@/utils/http/axios';
const listApi = async (params) => get({ url: '/myapp/index/message/list', params, data: {}, headers: {} });
const readApi = async (params, data = {}) => post({ url: '/myapp/index/message/read', params, data, headers: {} });
const deleteApi = async (params) => post({ url: '/myapp/index/message/delete', params, headers: {} });
export { listApi, readApi, deleteApi };
//# sourceMappingURL=message.js.map