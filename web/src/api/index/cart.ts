import {get, post} from '/@/utils/http/axios';

const listApi = async (params: any) => get<any>({url: '/myapp/index/cart/list', params, data: {}, headers: {}});
const addApi = async (data: any) => post<any>({url: '/myapp/index/cart/add', data, headers: {}});
const updateApi = async (params: any, data: any) => post<any>({url: '/myapp/index/cart/update', params, data, headers: {}});
const deleteApi = async (params: any) => post<any>({url: '/myapp/index/cart/delete', params, headers: {}});
const clearApi = async (data: any) => post<any>({url: '/myapp/index/cart/clear', data, headers: {}});
const settleApi = async (params: any) => get<any>({url: '/myapp/index/cart/settle', params, data: {}, headers: {}});

export {listApi, addApi, updateApi, deleteApi, clearApi, settleApi};
