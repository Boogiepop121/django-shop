import {get, post} from '/@/utils/http/axios';

const listApi = async (params: any = {}) => get<any>({url: '/myapp/index/groupbuy/list', params, data: {}, headers: {}});
const teamListApi = async (params: any = {}) => get<any>({url: '/myapp/index/groupbuy/team/list', params, data: {}, headers: {}});
const startApi = async (data: any) => post<any>({url: '/myapp/index/groupbuy/start', data, headers: {}});
const joinApi = async (data: any) => post<any>({url: '/myapp/index/groupbuy/join', data, headers: {}});

export {listApi, teamListApi, startApi, joinApi};
