import { get, post } from '/@/utils/http/axios';
var URL;
(function (URL) {
    URL["userWishList"] = "/api/thingWish/getUserWishList";
    URL["wish"] = "/api/thingWish/wish";
    URL["unWish"] = "/api/thingWish/unWish";
})(URL || (URL = {}));
const wishApi = async (data) => post({ url: URL.wish, params: {}, data: data, headers: { 'Content-Type': 'multipart/form-data;charset=utf-8' } });
const unWishApi = async (params) => post({ url: URL.unWish, params: params, headers: { 'Content-Type': 'multipart/form-data;charset=utf-8' } });
const userWishListApi = async (params) => get({ url: URL.userWishList, params: params });
export { wishApi, unWishApi, userWishListApi };
//# sourceMappingURL=thingWish.js.map