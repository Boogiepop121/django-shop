import {get, post} from '/@/utils/http/axios';

const questionListApi = async (params: any) => get<any>({url: '/myapp/index/qa/question/list', params, data: {}, headers: {}});
const questionCreateApi = async (data: any) => post<any>({url: '/myapp/index/qa/question/create', data, headers: {}});
const questionDeleteApi = async (params: any) => post<any>({url: '/myapp/index/qa/question/delete', params, headers: {}});
const answerListApi = async (params: any) => get<any>({url: '/myapp/index/qa/answer/list', params, data: {}, headers: {}});
const answerCreateApi = async (data: any) => post<any>({url: '/myapp/index/qa/answer/create', data, headers: {}});

export {questionListApi, questionCreateApi, questionDeleteApi, answerListApi, answerCreateApi};
