import {get, post} from '/@/utils/http/axios';

const listApi = async (params: any) => get<any>({url: '/myapp/index/message/list', params, data: {}, headers: {}});
const readApi = async (params: any, data: any = {}) => post<any>({url: '/myapp/index/message/read', params, data, headers: {}});
const deleteApi = async (params: any) => post<any>({url: '/myapp/index/message/delete', params, headers: {}});

export {listApi, readApi, deleteApi};
