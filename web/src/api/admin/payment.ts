import {get, post} from '/@/utils/http/axios';

const listApi = async (params: any = {}) => get<any>({url: '/myapp/admin/payment/list', params, data: {}, headers: {}});
const createApi = async (data: any) => post<any>({url: '/myapp/admin/payment/create', data, headers: {'Content-Type': 'multipart/form-data;charset=utf-8'}});
const updateApi = async (params: any, data: any) => post<any>({url: '/myapp/admin/payment/update', params, data, headers: {'Content-Type': 'multipart/form-data;charset=utf-8'}});
const deleteApi = async (params: any) => post<any>({url: '/myapp/admin/payment/delete', params, headers: {}});
export { listApi, createApi, updateApi, deleteApi };
