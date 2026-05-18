import { get, post } from '/@/utils/http/axios';
var URL;
(function (URL) {
    URL["list"] = "/myapp/index/thing/list";
    URL["detail"] = "/myapp/index/thing/detail";
    URL["addWishUser"] = "/myapp/index/thing/addWishUser";
    URL["addCollectUser"] = "/myapp/index/thing/addCollectUser";
    URL["getCollectThingList"] = "/myapp/index/thing/getCollectThingList";
    URL["getWishThingList"] = "/myapp/index/thing/getWishThingList";
    URL["removeCollectUser"] = "/myapp/index/thing/removeCollectUser";
    URL["removeWishUser"] = "/myapp/index/thing/removeWishUser";
})(URL || (URL = {}));
const listApi = async (params) => get({ url: URL.list, params: params, data: {}, headers: {} });
const detailApi = async (params) => get({ url: URL.detail, params: params, headers: {} });
const addWishUserApi = async (params) => post({ url: URL.addWishUser, params: params, headers: {} });
const addCollectUserApi = async (params) => post({ url: URL.addCollectUser, params: params, headers: {} });
const getCollectThingListApi = async (params) => get({ url: URL.getCollectThingList, params: params, headers: {} });
const getWishThingListApi = async (params) => get({ url: URL.getWishThingList, params: params, headers: {} });
const removeCollectUserApi = async (params) => post({ url: URL.removeCollectUser, params: params, headers: {} });
const removeWishUserApi = async (params) => post({ url: URL.removeWishUser, params: params, headers: {} });
export { listApi, detailApi, addWishUserApi, addCollectUserApi, getCollectThingListApi, getWishThingListApi, removeCollectUserApi, removeWishUserApi };
//# sourceMappingURL=thing.js.map