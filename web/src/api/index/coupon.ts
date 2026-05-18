import {get, post} from '/@/utils/http/axios';

const listApi = async (params: any = {}) => get<any>({url: '/myapp/index/coupon/list', params, data: {}, headers: {}});
const myApi = async (params: any) => get<any>({url: '/myapp/index/coupon/my', params, data: {}, headers: {}});
const receiveApi = async (data: any) => post<any>({url: '/myapp/index/coupon/receive', data, headers: {}});

export {listApi, myApi, receiveApi};
