import {get, post} from '/@/utils/http/axios';

const listApi = async (url: string, params: any = {}) => get<any>({url, params, data: {}, headers: {}});
const createApi = async (url: string, data: any) => post<any>({url, data, headers: {'Content-Type': 'multipart/form-data;charset=utf-8'}});
const updateApi = async (url: string, params: any, data: any) => post<any>({url, params, data, headers: {'Content-Type': 'multipart/form-data;charset=utf-8'}});
const deleteApi = async (url: string, params: any) => post<any>({url, params, headers: {}});
const actionApi = async (url: string, params: any = {}, data: any = {}) => post<any>({url, params, data, headers: {}});

export {listApi, createApi, updateApi, deleteApi, actionApi};
