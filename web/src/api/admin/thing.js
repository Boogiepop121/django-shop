import { get, post } from '/@/utils/http/axios';
var URL;
(function (URL) {
    URL["list"] = "/myapp/admin/thing/list";
    URL["create"] = "/myapp/admin/thing/create";
    URL["update"] = "/myapp/admin/thing/update";
    URL["delete"] = "/myapp/admin/thing/delete";
    URL["detail"] = "/api/thing/detail";
})(URL || (URL = {}));
const listApi = async (params) => get({ url: URL.list, params: params, data: {}, headers: {} });
const createApi = async (data) => post({ url: URL.create, params: {}, data: data, headers: { 'Content-Type': 'multipart/form-data;charset=utf-8' } });
const updateApi = async (params, data) => post({ url: URL.update, params: params, data: data, headers: { 'Content-Type': 'multipart/form-data;charset=utf-8' } });
const deleteApi = async (params) => post({ url: URL.delete, params: params, headers: {} });
const detailApi = async (params) => get({ url: URL.detail, params: params, headers: {} });
export { listApi, createApi, updateApi, deleteApi, detailApi };
//# sourceMappingURL=thing.js.map