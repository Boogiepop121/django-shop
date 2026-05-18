import {get, post} from '/@/utils/http/axios';

const listApi = async (params: any) => get<any>({url: '/myapp/index/delivery/list', params, data: {}, headers: {}});
const receiveApi = async (data: any) => post<any>({url: '/myapp/index/delivery/receive', data, headers: {}});

export {listApi, receiveApi};
