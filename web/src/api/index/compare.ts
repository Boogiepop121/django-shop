import {get, post} from '/@/utils/http/axios';

const listApi = async (params: any) => get<any>({url: '/myapp/index/compare/list', params, data: {}, headers: {}});
const addApi = async (data: any) => post<any>({url: '/myapp/index/compare/add', data, headers: {}});
const deleteApi = async (params: any) => post<any>({url: '/myapp/index/compare/delete', params, headers: {}});

export {listApi, addApi, deleteApi};
