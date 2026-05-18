import {get, post} from '/@/utils/http/axios';

const listApi = async (params: any) => get<any>({url: '/myapp/index/refund/list', params, data: {}, headers: {}});
const applyApi = async (data: any) => post<any>({url: '/myapp/index/refund/apply', data, headers: {}});

export {listApi, applyApi};
