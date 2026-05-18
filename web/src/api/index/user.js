import { get, post } from '/@/utils/http/axios';
var URL;
(function (URL) {
    URL["userLogin"] = "/myapp/index/user/login";
    URL["userRegister"] = "/myapp/index/user/register";
    URL["detail"] = "/myapp/index/user/info";
    URL["updateUserPwd"] = "/myapp/index/user/updatePwd";
    URL["updateUserInfo"] = "/myapp/index/user/update";
})(URL || (URL = {}));
const detailApi = async (params) => get({ url: URL.detail, params: params, data: {}, headers: {} });
const userLoginApi = async (data) => post({ url: URL.userLogin, data, headers: { 'Content-Type': 'multipart/form-data;charset=utf-8' } });
const userRegisterApi = async (data) => post({ url: URL.userRegister, params: {}, data: data });
const updateUserPwdApi = async (params, data) => post({ url: URL.updateUserPwd, params: params, data: data });
const updateUserInfoApi = async (params, data) => post({ url: URL.updateUserInfo, params: params, data: data, headers: { 'Content-Type': 'multipart/form-data;charset=utf-8' } });
export { detailApi, userLoginApi, userRegisterApi, updateUserPwdApi, updateUserInfoApi };
//# sourceMappingURL=user.js.map