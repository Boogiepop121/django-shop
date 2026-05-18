import { useUserStore } from '/@/store';
import { message } from "ant-design-vue";
import LogoIcon from '/@/assets/images/k-logo.png';
import MailIcon from '/@/assets/images/mail-icon.svg';
import PwdIcon from '/@/assets/images/pwd-icon.svg';
const router = useRouter();
const userStore = useUserStore();
const pageData = reactive({
    loginForm: {
        username: '',
        password: ''
    }
});
const handleLogin = () => {
    userStore.login({
        username: pageData.loginForm.username,
        password: pageData.loginForm.password
    }).then(res => {
        loginSuccess();
        console.log('success==>', userStore.user_name);
        console.log('success==>', userStore.user_id);
        console.log('success==>', userStore.user_token);
    }).catch(err => {
        message.warn(err.msg || '登录失败');
    });
};
const handleCreateUser = () => {
    router.push({ name: 'register' });
};
const loginSuccess = () => {
    router.push({ name: 'portal' });
    message.success('登录成功！');
};
const __VLS_ctx = {
    ...{},
    ...{},
};
let __VLS_components;
let __VLS_intrinsics;
let __VLS_directives;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "container" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "login-page pc-style" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.img)({
    src: (__VLS_ctx.LogoIcon),
    alt: "logo",
    ...{ class: "logo-icon" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "login-tab" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "tab-selected" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "tabline tabline-width" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "mail-login" },
    type: "login",
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "common-input" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.img)({
    src: (__VLS_ctx.MailIcon),
    ...{ class: "left-icon" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "input-view" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.input, __VLS_intrinsics.input)({
    placeholder: "请输入注册邮箱",
    value: (__VLS_ctx.pageData.loginForm.username),
    type: "text",
    ...{ class: "input" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
    ...{ class: "err-view" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "common-input" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.img)({
    src: (__VLS_ctx.PwdIcon),
    ...{ class: "left-icon" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "input-view" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.input, __VLS_intrinsics.input)({
    placeholder: "请输入密码",
    type: "password",
    ...{ class: "input" },
});
(__VLS_ctx.pageData.loginForm.password);
;
__VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
    ...{ class: "err-view" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "next-btn-view" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
    ...{ onClick: (__VLS_ctx.handleLogin) },
    ...{ class: "next-btn btn-active" },
    ...{ style: {} },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "operation" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
    ...{ onClick: (__VLS_ctx.handleCreateUser) },
    ...{ class: "forget-pwd" },
    ...{ style: {} },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
    ...{ class: "forget-pwd" },
    ...{ style: {} },
});
;
[LogoIcon, MailIcon, pageData, pageData, PwdIcon, handleLogin, handleCreateUser,];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
//# sourceMappingURL=login.vue.js.map