import { get } from '/@/utils/http/axios';
var URL;
(function (URL) {
    URL["list"] = "/myapp/admin/overview/count";
    URL["sysInfo"] = "/myapp/admin/overview/sysInfo";
})(URL || (URL = {}));
const listApi = async (params) => get({ url: URL.list, params: params, data: {}, headers: {} });
const sysInfoApi = async (params) => get({ url: URL.sysInfo, params: params, data: {}, headers: {} });
export { listApi, sysInfoApi };
//# sourceMappingURL=overview.js.map