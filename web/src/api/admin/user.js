import { get, post } from '/@/utils/http/axios';
var URL;
(function (URL) {
    URL["login"] = "/myapp/admin/adminLogin";
    URL["userList"] = "/myapp/admin/user/list";
    URL["detail"] = "/api/user/detail";
    URL["create"] = "/myapp/admin/user/create";
    URL["update"] = "/myapp/admin/user/update";
    URL["delete"] = "/myapp/admin/user/delete";
    URL["userLogin"] = "/api/user/userLogin";
    URL["userRegister"] = "/api/user/userRegister";
    URL["updateUserPwd"] = "/api/user/updatePwd";
    URL["updateUserInfo"] = "/api/user/updateUserInfo";
})(URL || (URL = {}));
const loginApi = async (data) => post({ url: URL.login, data, headers: { 'Content-Type': 'multipart/form-data;charset=utf-8' } });
const listApi = async (params) => get({ url: URL.userList, params: params, data: {}, headers: {} });
const detailApi = async (params) => get({ url: URL.detail, params: params, data: {}, headers: {} });
const createApi = async (data) => post({ url: URL.create, params: {}, data: data, headers: { 'Content-Type': 'multipart/form-data;charset=utf-8' } });
const updateApi = async (params, data) => post({ url: URL.update, params: params, data: data, headers: { 'Content-Type': 'multipart/form-data;charset=utf-8' } });
const deleteApi = async (params) => post({ url: URL.delete, params: params, headers: {} });
const userLoginApi = async (data) => post({ url: URL.userLogin, data, headers: { 'Content-Type': 'multipart/form-data;charset=utf-8' } });
const userRegisterApi = async (data) => post({ url: URL.userRegister, params: {}, data: data, headers: { 'Content-Type': 'multipart/form-data;charset=utf-8' } });
const updateUserPwdApi = async (params) => post({ url: URL.updateUserPwd, params: params });
const updateUserInfoApi = async (data) => post({ url: URL.updateUserInfo, data: data, headers: { 'Content-Type': 'multipart/form-data;charset=utf-8' } });
export { loginApi, listApi, detailApi, createApi, updateApi, deleteApi, userLoginApi, userRegisterApi, updateUserPwdApi, updateUserInfoApi };
//# sourceMappingURL=user.js.map