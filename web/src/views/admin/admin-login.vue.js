import { useUserStore } from '/@/store';
import logoImage from '/@/assets/images/k-logo.png';
const router = useRouter();
const userStore = useUserStore();
import { message } from "ant-design-vue";
const myform = ref();
const loginBtn = ref(false);
const checked = ref(false);
const data = reactive({
    loginForm: {
        username: 'admin123',
        password: 'admin123'
    },
    rules: {
        username: [
            { required: true, message: '请输入用户名', trigger: 'blur' }
        ],
        password: [
            { required: true, message: '请输入密码', trigger: 'blur' }
        ]
    }
});
const handleSubmit = () => {
    myform.value?.validate().then(() => {
        handleLogin();
    }).catch(() => {
        message.warn('不能为空');
    });
};
const handleLogin = () => {
    userStore.adminLogin({
        username: data.loginForm.username,
        password: data.loginForm.password
    }).then(res => {
        loginSuccess();
    }).catch(err => {
        message.warn(err.msg || '登录失败');
    });
};
const loginSuccess = () => {
    router.push({ path: '/admin' });
    message.success('登录成功！');
};
const __VLS_ctx = {
    ...{},
    ...{},
};
let __VLS_components;
let __VLS_intrinsics;
let __VLS_directives;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    id: "userLayout",
});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "user-layout-header" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.img)({
    ...{ class: "logo" },
    src: (__VLS_ctx.logoImage),
    alt: "",
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "main-container" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "main" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "main_right" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.h2, __VLS_intrinsics.h2)({
    ...{ class: "sys_title" },
});
;
let __VLS_0;
aForm;
const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new __VLS_0({
    ref: "myform",
    layout: "vertical",
    model: (__VLS_ctx.data.loginForm),
    rules: (__VLS_ctx.data.rules),
    hideRequiredMark: (true),
}));
const __VLS_2 = __VLS_1({
    ref: "myform",
    layout: "vertical",
    model: (__VLS_ctx.data.loginForm),
    rules: (__VLS_ctx.data.rules),
    hideRequiredMark: (true),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_5;
const { default: __VLS_7 } = __VLS_3.slots;
let __VLS_8;
aFormItem;
const __VLS_9 = __VLS_asFunctionalComponent1(__VLS_8, new __VLS_8({
    name: "username",
    label: "账号",
    colon: (false),
}));
const __VLS_10 = __VLS_9({
    name: "username",
    label: "账号",
    colon: (false),
}, ...__VLS_functionalComponentArgsRest(__VLS_9));
const { default: __VLS_13 } = __VLS_11.slots;
let __VLS_14;
aInput;
const __VLS_15 = __VLS_asFunctionalComponent1(__VLS_14, new __VLS_14({
    ...{ 'onPressEnter': {} },
    size: "large",
    placeholder: "请输入登录账号",
    value: (__VLS_ctx.data.loginForm.username),
}));
const __VLS_16 = __VLS_15({
    ...{ 'onPressEnter': {} },
    size: "large",
    placeholder: "请输入登录账号",
    value: (__VLS_ctx.data.loginForm.username),
}, ...__VLS_functionalComponentArgsRest(__VLS_15));
let __VLS_19;
const __VLS_20 = ({ pressEnter: {} },
    { onPressEnter: (__VLS_ctx.handleSubmit) });
const { default: __VLS_21 } = __VLS_17.slots;
let __VLS_22;
aIcon;
const __VLS_23 = __VLS_asFunctionalComponent1(__VLS_22, new __VLS_22({
    slot: "prefix",
    type: "user",
}));
const __VLS_24 = __VLS_23({
    slot: "prefix",
    type: "user",
}, ...__VLS_functionalComponentArgsRest(__VLS_23));
[logoImage, data, data, data, handleSubmit,];
var __VLS_17;
var __VLS_18;
[];
var __VLS_11;
let __VLS_27;
aFormItem;
const __VLS_28 = __VLS_asFunctionalComponent1(__VLS_27, new __VLS_27({
    name: "password",
    label: "密码",
    colon: (false),
}));
const __VLS_29 = __VLS_28({
    name: "password",
    label: "密码",
    colon: (false),
}, ...__VLS_functionalComponentArgsRest(__VLS_28));
const { default: __VLS_32 } = __VLS_30.slots;
let __VLS_33;
aInput;
const __VLS_34 = __VLS_asFunctionalComponent1(__VLS_33, new __VLS_33({
    ...{ 'onPressEnter': {} },
    size: "large",
    type: "password",
    placeholder: "请输入登录密码",
    value: (__VLS_ctx.data.loginForm.password),
}));
const __VLS_35 = __VLS_34({
    ...{ 'onPressEnter': {} },
    size: "large",
    type: "password",
    placeholder: "请输入登录密码",
    value: (__VLS_ctx.data.loginForm.password),
}, ...__VLS_functionalComponentArgsRest(__VLS_34));
let __VLS_38;
const __VLS_39 = ({ pressEnter: {} },
    { onPressEnter: (__VLS_ctx.handleSubmit) });
const { default: __VLS_40 } = __VLS_36.slots;
let __VLS_41;
aIcon;
const __VLS_42 = __VLS_asFunctionalComponent1(__VLS_41, new __VLS_41({
    slot: "prefix",
    type: "lock",
}));
const __VLS_43 = __VLS_42({
    slot: "prefix",
    type: "lock",
}, ...__VLS_functionalComponentArgsRest(__VLS_42));
[data, handleSubmit,];
var __VLS_36;
var __VLS_37;
[];
var __VLS_30;
let __VLS_46;
aFormItem;
const __VLS_47 = __VLS_asFunctionalComponent1(__VLS_46, new __VLS_46({
    ...{ style: {} },
}));
const __VLS_48 = __VLS_47({
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_47));
const { default: __VLS_51 } = __VLS_49.slots;
let __VLS_52;
aButton;
const __VLS_53 = __VLS_asFunctionalComponent1(__VLS_52, new __VLS_52({
    ...{ 'onClick': {} },
    ...{ class: "login-button" },
    type: "primary",
    loading: (__VLS_ctx.loginBtn),
    size: "large",
    block: true,
}));
const __VLS_54 = __VLS_53({
    ...{ 'onClick': {} },
    ...{ class: "login-button" },
    type: "primary",
    loading: (__VLS_ctx.loginBtn),
    size: "large",
    block: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_53));
let __VLS_57;
const __VLS_58 = ({ click: {} },
    { onClick: (__VLS_ctx.handleSubmit) });
;
const { default: __VLS_59 } = __VLS_55.slots;
[handleSubmit, loginBtn,];
var __VLS_55;
var __VLS_56;
[];
var __VLS_49;
[];
var __VLS_3;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "error-tip" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.footer, __VLS_intrinsics.footer)({
    ...{ class: "footer" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "copyright" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
var __VLS_6 = __VLS_5;
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
//# sourceMappingURL=admin-login.vue.js.map