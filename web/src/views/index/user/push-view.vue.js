import { message } from "ant-design-vue";
import { detailApi, updateUserInfoApi } from '/@/api/index/user';
import { useUserStore } from "/@/store";
const router = useRouter();
const userStore = useUserStore();
let push_email = ref('');
let push_switch = ref(false);
onMounted(() => {
    getUserInfo();
});
const getUserInfo = () => {
    let userId = userStore.user_id;
    detailApi({ id: userId }).then(res => {
        if (res.data) {
            push_email.value = res.data.push_email;
            if (res.data.push_switch) {
                push_switch.value = true;
            }
        }
    }).catch(err => {
        console.log(err);
    });
};
const handleSave = () => {
    const reg = /^[a-zA-Z0-9][a-zA-Z0-9_]+\@[a-zA-Z0-9]+\.[a-zA-Z]{2,5}(\.[a-zA-Z]{2,5})*$/i;
    if (!push_email.value.match(reg)) {
        message.warn('请输入正确的邮箱格式');
        return;
    }
    let userId = userStore.user_id;
    const formData = new FormData();
    if (push_email.value) {
        formData.append('push_email', push_email.value);
    }
    formData.append('push_switch', push_switch.value ? 'true' : 'false');
    updateUserInfoApi({
        id: userId
    }, formData).then(res => {
        getUserInfo();
        message.success('保存成功');
    }).catch(err => {
        console.log(err);
    });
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
    ...{ class: "push-view" },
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
    type: "text",
    ...{ class: "input-dom" },
    placeholder: "请输入邮箱",
    value: (__VLS_ctx.push_email),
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
let __VLS_0;
aSwitch;
const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new __VLS_0({
    checked: (__VLS_ctx.push_switch),
}));
const __VLS_2 = __VLS_1({
    checked: (__VLS_ctx.push_switch),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
__VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.handleSave();
            [push_email, push_switch, handleSave,];
        } },
    ...{ class: "save mg" },
});
;
;
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
//# sourceMappingURL=push-view.vue.js.map