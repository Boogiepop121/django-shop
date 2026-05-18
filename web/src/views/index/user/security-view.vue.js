import { message } from "ant-design-vue";
import { updateUserPwdApi } from '/@/api/index/user';
import { useUserStore } from "/@/store";
const router = useRouter();
const userStore = useUserStore();
let password = ref('');
let newPassword1 = ref('');
let newPassword2 = ref('');
const handleBindMobile = () => {
    message.info('功能开发中');
};
const handleUpdatePwd = () => {
    if (!password.value || !newPassword1.value || !newPassword2.value) {
        message.warn('不能为空');
        return;
    }
    if (newPassword1.value !== newPassword2.value) {
        message.warn('密码不一致');
        return;
    }
    let userId = userStore.user_id;
    updateUserPwdApi({
        id: userId
    }, {
        password: password.value,
        newPassword1: newPassword1.value,
        newPassword2: newPassword2.value,
    }).then(res => {
        message.success('修改成功');
    }).catch(err => {
        message.error(err.msg);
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
    ...{ class: "content-list" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "list-title" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "list-content" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "safe-view" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "safe-info-box" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "item flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "label" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "right-box flex-center flex-view" },
});
;
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "safe-text" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.progress, __VLS_intrinsics.progress)({
    max: "3",
    ...{ class: "safe-line" },
    value: "2",
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "item flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "label" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "right-box" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.input, __VLS_intrinsics.input)({
    ...{ class: "input-dom" },
    placeholder: "请输入手机号",
});
;
let __VLS_0;
aButton;
const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new __VLS_0({
    ...{ 'onClick': {} },
    type: "link",
}));
const __VLS_2 = __VLS_1({
    ...{ 'onClick': {} },
    type: "link",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
let __VLS_5;
const __VLS_6 = ({ click: {} },
    { onClick: (...[$event]) => {
            __VLS_ctx.handleBindMobile();
            [handleBindMobile,];
        } });
const { default: __VLS_7 } = __VLS_3.slots;
[];
var __VLS_3;
var __VLS_4;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "edit-pwd-box" },
    ...{ style: {} },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "pwd-edit" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "item flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "label" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "right-box" },
});
;
let __VLS_8;
aInputPassword;
const __VLS_9 = __VLS_asFunctionalComponent1(__VLS_8, new __VLS_8({
    placeholder: "输入当前密码",
    value: (__VLS_ctx.password),
}));
const __VLS_10 = __VLS_9({
    placeholder: "输入当前密码",
    value: (__VLS_ctx.password),
}, ...__VLS_functionalComponentArgsRest(__VLS_9));
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "item flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "label" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "right-box" },
});
;
let __VLS_13;
aInputPassword;
const __VLS_14 = __VLS_asFunctionalComponent1(__VLS_13, new __VLS_13({
    placeholder: "输入新密码",
    value: (__VLS_ctx.newPassword1),
}));
const __VLS_15 = __VLS_14({
    placeholder: "输入新密码",
    value: (__VLS_ctx.newPassword1),
}, ...__VLS_functionalComponentArgsRest(__VLS_14));
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "item flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "label" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "right-box" },
});
;
let __VLS_18;
aInputPassword;
const __VLS_19 = __VLS_asFunctionalComponent1(__VLS_18, new __VLS_18({
    placeholder: "重复输入密码",
    value: (__VLS_ctx.newPassword2),
}));
const __VLS_20 = __VLS_19({
    placeholder: "重复输入密码",
    value: (__VLS_ctx.newPassword2),
}, ...__VLS_functionalComponentArgsRest(__VLS_19));
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "item flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "label" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "right-box" },
});
;
let __VLS_23;
aButton;
const __VLS_24 = __VLS_asFunctionalComponent1(__VLS_23, new __VLS_23({
    ...{ 'onClick': {} },
    type: "primary",
}));
const __VLS_25 = __VLS_24({
    ...{ 'onClick': {} },
    type: "primary",
}, ...__VLS_functionalComponentArgsRest(__VLS_24));
let __VLS_28;
const __VLS_29 = ({ click: {} },
    { onClick: (...[$event]) => {
            __VLS_ctx.handleUpdatePwd();
            [password, newPassword1, newPassword2, handleUpdatePwd,];
        } });
const { default: __VLS_30 } = __VLS_26.slots;
[];
var __VLS_26;
var __VLS_27;
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
//# sourceMappingURL=security-view.vue.js.map