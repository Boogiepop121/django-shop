import { get, post } from '/@/utils/http/axios';
var URL;
(function (URL) {
    URL["create"] = "/myapp/index/comment/create";
    URL["listThingComments"] = "/myapp/index/comment/list";
    URL["listUserComments"] = "/myapp/index/comment/listMyComments";
    URL["like"] = "/myapp/index/comment/like";
})(URL || (URL = {}));
const createApi = async (data) => post({
    url: URL.create,
    params: {},
    data: data,
    headers: { 'Content-Type': 'multipart/form-data;charset=utf-8' }
});
const listThingCommentsApi = async (params) => get({ url: URL.listThingComments, params: params, data: {}, headers: {} });
const listUserCommentsApi = async (params) => get({ url: URL.listUserComments, params: params, data: {}, headers: {} });
const likeApi = async (params) => post({ url: URL.like, params: params, headers: {} });
export { createApi, listThingCommentsApi, listUserCommentsApi, likeApi };
//# sourceMappingURL=comment.js.map