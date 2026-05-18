import { get } from '/@/utils/http/axios';
var URL;
(function (URL) {
    URL["loginLogList"] = "/myapp/admin/loginLog/list";
    URL["opLogList"] = "/myapp/admin/opLog/list";
    URL["errorLogList"] = "/myapp/admin/errorLog/list";
})(URL || (URL = {}));
const listLoginLogApi = async (params) => get({ url: URL.loginLogList, params: params, data: {}, headers: {} });
const listOpLogListApi = async (params) => get({ url: URL.opLogList, params: params, data: {}, headers: {} });
const listErrorLogListApi = async (params) => get({ url: URL.errorLogList, params: params, data: {}, headers: {} });
export { listLoginLogApi, listOpLogListApi, listErrorLogListApi };
//# sourceMappingURL=log.js.map