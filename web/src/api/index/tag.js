import { get } from '/@/utils/http/axios';
var URL;
(function (URL) {
    URL["list"] = "/myapp/index/tag/list";
})(URL || (URL = {}));
const listApi = async (params) => get({ url: URL.list, params: params, data: {}, headers: {} });
export { listApi };
//# sourceMappingURL=tag.js.map