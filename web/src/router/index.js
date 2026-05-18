import { createRouter, createWebHistory } from 'vue-router';
import root from './root';
import { ADMIN_USER_TOKEN, USER_TOKEN } from '/@/store/constants';
const allowList = ['adminLogin', 'login', 'register', 'portal', 'search', 'detail', '403', '404'];
const loginRoutePath = '/index/login';
const adminLoginRoutePath = '/adminLogin';
const router = createRouter({
    history: createWebHistory(),
    routes: root,
});
router.beforeEach(async (to, from, next) => {
    console.log(to, from);
    if (to.path.startsWith('/admin')) {
        if (localStorage.getItem(ADMIN_USER_TOKEN)) {
            if (to.path === adminLoginRoutePath) {
                next({ path: '/' });
            }
            else {
                next();
            }
        }
        else {
            if (allowList.includes(to.name)) {
                next();
            }
            else {
                next({ path: adminLoginRoutePath, query: { redirect: to.fullPath } });
            }
        }
    }
    if (to.path.startsWith('/index')) {
        if (localStorage.getItem(USER_TOKEN)) {
            if (to.path === loginRoutePath) {
                next({ path: '/' });
            }
            else {
                next();
            }
        }
        else {
            if (allowList.includes(to.name)) {
                next();
            }
            else {
                next({ path: loginRoutePath, query: { redirect: to.fullPath } });
            }
        }
    }
});
router.afterEach((_to) => {
    document.getElementById("html")?.scrollTo(0, 0);
});
export default router;
//# sourceMappingURL=index.js.map