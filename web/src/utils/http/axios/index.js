import axios from 'axios';
import { ADMIN_USER_TOKEN, USER_TOKEN, BASE_URL } from '/@/store/constants';
const service = axios.create({
    baseURL: BASE_URL + '',
    timeout: 15000,
});
service.interceptors.request.use((config) => {
    config.headers.ADMINTOKEN = localStorage.getItem(ADMIN_USER_TOKEN);
    config.headers.TOKEN = localStorage.getItem(USER_TOKEN);
    return config;
}, (error) => {
    return Promise.reject(error);
});
service.interceptors.response.use((response) => {
    if (response.status == 200) {
        if (response.data.code == 0 || response.data.code == 200) {
            return response;
        }
        else {
            return Promise.reject(response.data);
        }
    }
    else {
        return Promise.reject(response.data);
    }
}, (error) => {
    console.log(error.response.status);
    if (error.response.status == 404) {
    }
    else if (error.response.status == 403) {
    }
    return Promise.reject(error);
});
const request = (config) => {
    const conf = config;
    return new Promise((resolve, reject) => {
        service.request(conf).then((res) => {
            const data = res.data;
            resolve(data);
        }).catch(err => {
            reject(err);
        });
    });
};
export function get(config) {
    return request({ ...config, method: 'GET' });
}
export function post(config) {
    return request({ ...config, method: 'POST' });
}
export default request;
//# sourceMappingURL=index.js.map