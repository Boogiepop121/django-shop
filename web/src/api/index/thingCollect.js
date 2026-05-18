import { get, post } from '/@/utils/http/axios';
var URL;
(function (URL) {
    URL["userCollectList"] = "/api/thingCollect/getUserCollectList";
    URL["collect"] = "/api/thingCollect/collect";
    URL["unCollect"] = "/api/thingCollect/unCollect";
})(URL || (URL = {}));
const collectApi = async (data) => post({ url: URL.collect, params: {}, data: data, headers: { 'Content-Type': 'multipart/form-data;charset=utf-8' } });
const unCollectApi = async (params) => post({ url: URL.unCollect, params: params, headers: { 'Content-Type': 'multipart/form-data;charset=utf-8' } });
const userCollectListApi = async (params) => get({ url: URL.userCollectList, params: params });
export { collectApi, unCollectApi, userCollectListApi };
//# sourceMappingURL=thingCollect.js.map