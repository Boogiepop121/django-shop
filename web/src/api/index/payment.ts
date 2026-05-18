import {get, post} from '/@/utils/http/axios';

const listApi = async (params: any) => get<any>({url: '/myapp/index/payment/list', params, data: {}, headers: {}});
const createApi = async (data: any) => post<any>({url: '/myapp/index/payment/create', data, headers: {}});
const payApi = async (params: any, data: any = {}) => post<any>({url: '/myapp/index/payment/pay', params, data, headers: {}});

export {listApi, createApi, payApi};
