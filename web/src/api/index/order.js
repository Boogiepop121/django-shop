import { get, post } from '/@/utils/http/axios';
var URL;
(function (URL) {
    URL["create"] = "/myapp/index/order/create";
    URL["cancelUserOrder"] = "/myapp/index/order/cancel_order";
    URL["userOrderList"] = "/myapp/index/order/list";
})(URL || (URL = {}));
const createApi = async (data) => post({ url: URL.create, data: data, headers: {} });
const userOrderListApi = async (params) => get({ url: URL.userOrderList, params: params, data: {}, headers: {} });
const cancelUserOrderApi = async (params) => post({ url: URL.cancelUserOrder, params: params, headers: {} });
export { createApi, userOrderListApi, cancelUserOrderApi };
//# sourceMappingURL=order.js.map