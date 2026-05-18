import { get, post } from '/@/utils/http/axios';
var URL;
(function (URL) {
    URL["list"] = "/myapp/admin/order/list";
    URL["create"] = "/myapp/admin/order/create";
    URL["update"] = "/myapp/admin/order/update";
    URL["delete"] = "/myapp/admin/order/delete";
    URL["cancel"] = "/myapp/admin/order/cancel_order";
    URL["cancelUserOrder"] = "/api/order/cancelUserOrder";
    URL["userOrderList"] = "/api/order/userOrderList";
})(URL || (URL = {}));
const listApi = async (params) => get({ url: URL.list, params: params, data: {}, headers: {} });
const userOrderListApi = async (params) => get({ url: URL.userOrderList, params: params, data: {}, headers: {} });
const createApi = async (data) => post({
    url: URL.create,
    params: {},
    data: data,
    headers: { 'Content-Type': 'multipart/form-data;charset=utf-8' }
});
const updateApi = async (params, data) => post({
    url: URL.update,
    params: params,
    data: data,
    headers: { 'Content-Type': 'multipart/form-data;charset=utf-8' }
});
const deleteApi = async (params) => post({ url: URL.delete, params: params, headers: {} });
const cancelApi = async (params) => post({ url: URL.cancel, params: params, headers: {} });
const cancelUserOrderApi = async (params) => post({ url: URL.cancelUserOrder, params: params, headers: {} });
export { listApi, userOrderListApi, createApi, updateApi, deleteApi, cancelApi, cancelUserOrderApi };
//# sourceMappingURL=order.js.map