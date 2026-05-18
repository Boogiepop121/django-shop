import { userRegisterApi } from '/@/api/index/user';
import { message } from "ant-design-vue";
import MailIcon from '/@/assets/images/mail-icon.svg';
import PwdIcon from '/@/assets/images/pwd-icon.svg';
const router = useRouter();
const tData = reactive({
    loginForm: {
        username: '',
        password: '',
        repassword: ''
    }
});
const handleRegister = () => {
    console.log('login');
    if (tData.loginForm.username === ''
        || tData.loginForm.password === ''
        || tData.loginForm.repassword === '') {
        message.warn('不能为空！');
        return;
    }
    userRegisterApi({
        username: tData.loginForm.username,
        password: tData.loginForm.password,
        repassword: tData.loginForm.repassword
    }).then(res => {
        message.success('注册成功！');
        router.push({ name: 'login' });
    }).catch(err => {
        message.error(err.msg || '注册失败');
    });
};
const __VLS_ctx = {
    ...{},
    ...{},
};
let __VLS_components;
let __VLS_intrinsics;
let __VLS_directives;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "container" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "tel-regist-page pc-style" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "regist-title" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.router.push({ name: 'login' });
            [router,];
        } },
    ...{ class: "toWxLogin" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "regist-padding" },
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
    placeholder: "请输入邮箱",
    value: (__VLS_ctx.tData.loginForm.username),
    type: "text",
    ...{ class: "input" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
    ...{ class: "err-view" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "regist-padding" },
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
(__VLS_ctx.tData.loginForm.password);
;
__VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
    ...{ class: "err-view" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "regist-padding" },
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
    placeholder: "请再次输入密码",
    type: "password",
    ...{ class: "input" },
});
(__VLS_ctx.tData.loginForm.repassword);
;
__VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
    ...{ class: "err-view" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "tel-login" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "next-btn-view" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
    ...{ onClick: (__VLS_ctx.handleRegister) },
    ...{ class: "next-btn" },
});
;
[MailIcon, tData, tData, tData, PwdIcon, PwdIcon, handleRegister,];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
//# sourceMappingURL=register.vue.js.map