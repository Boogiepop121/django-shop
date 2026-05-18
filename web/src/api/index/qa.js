import { get, post } from '/@/utils/http/axios';
const questionListApi = async (params) => get({ url: '/myapp/index/qa/question/list', params, data: {}, headers: {} });
const questionCreateApi = async (data) => post({ url: '/myapp/index/qa/question/create', data, headers: {} });
const questionDeleteApi = async (params) => post({ url: '/myapp/index/qa/question/delete', params, headers: {} });
const answerListApi = async (params) => get({ url: '/myapp/index/qa/answer/list', params, data: {}, headers: {} });
const answerCreateApi = async (data) => post({ url: '/myapp/index/qa/answer/create', data, headers: {} });
export { questionListApi, questionCreateApi, questionDeleteApi, answerListApi, answerCreateApi };
//# sourceMappingURL=qa.js.map