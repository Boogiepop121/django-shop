import {get, post} from '/@/utils/http/axios';

const listApi = async (params: any = {}) => get<any>({url: '/myapp/index/seckill/list', params, data: {}, headers: {}});
const buyApi = async (data: any) => post<any>({url: '/myapp/index/seckill/buy', data, headers: {}});

export {listApi, buyApi};
