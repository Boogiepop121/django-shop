import { get } from '/@/utils/http/axios';
var URL;
(function (URL) {
    URL["list"] = "/myapp/index/classification/list";
})(URL || (URL = {}));
const listApi = async (params) => get({ url: URL.list, params: params, data: {}, headers: {} });
export { listApi };
//# sourceMappingURL=classification.js.map