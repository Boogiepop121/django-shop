import { get } from '/@/utils/http/axios';
var URL;
(function (URL) {
    URL["list"] = "/myapp/index/notice/list_api";
})(URL || (URL = {}));
const listApi = async (params) => get({ url: URL.list, params: params, data: {}, headers: {} });
export { listApi };
//# sourceMappingURL=notice.js.map