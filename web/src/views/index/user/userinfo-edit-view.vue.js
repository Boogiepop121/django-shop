import { message } from "ant-design-vue";
import { detailApi, updateUserInfoApi } from '/@/api/index/user';
import { BASE_URL } from "/@/store/constants";
import { useUserStore } from "/@/store";
import AvatarIcon from '/@/assets/images/avatar.jpg';
const router = useRouter();
const userStore = useUserStore();
let loading = ref(false);
let tData = reactive({
    form: {
        avatar: undefined,
        avatarFile: undefined,
        nickname: undefined,
        email: undefined,
        mobile: undefined,
        description: undefined,
    }
});
onMounted(() => {
    getUserInfo();
});
const beforeUpload = (file) => {
    const fileName = new Date().getTime().toString() + '.' + file.type.substring(6);
    const copyFile = new File([file], fileName);
    console.log(copyFile);
    tData.form.avatarFile = copyFile;
    return false;
};
const getUserInfo = () => {
    loading.value = true;
    let userId = userStore.user_id;
    detailApi({ id: userId }).then(res => {
        tData.form = res.data;
        if (tData.form.avatar) {
            tData.form.avatar = BASE_URL + tData.form.avatar;
        }
        loading.value = false;
    }).catch(err => {
        console.log(err);
        loading.value = false;
    });
};
const submit = () => {
    let formData = new FormData();
    let userId = userStore.user_id;
    if (tData.form.avatarFile) {
        formData.append('avatar', tData.form.avatarFile);
    }
    if (tData.form.nickname) {
        formData.append('nickname', tData.form.nickname);
    }
    if (tData.form.email) {
        formData.append('email', tData.form.email);
    }
    if (tData.form.mobile) {
        formData.append('mobile', tData.form.mobile);
    }
    if (tData.form.description) {
        formData.append('description', tData.form.description);
    }
    updateUserInfoApi({
        id: userId
    }, formData).then(res => {
        message.success('保存成功');
        getUserInfo();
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
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "content-list" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "list-title" },
});
;
let __VLS_0;
aSpin;
const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new __VLS_0({
    spinning: (__VLS_ctx.loading),
    ...{ style: {} },
}));
const __VLS_2 = __VLS_1({
    spinning: (__VLS_ctx.loading),
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
const { default: __VLS_5 } = __VLS_3.slots;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "list-content" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "edit-view" },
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
    ...{ class: "right-box avatar-box flex-view" },
});
;
;
;
if (__VLS_ctx.tData.form && __VLS_ctx.tData.form.avatar) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.img)({
        src: (__VLS_ctx.tData.form.avatar),
        ...{ class: "avatar" },
    });
    ;
}
else {
    __VLS_asFunctionalElement1(__VLS_intrinsics.img)({
        src: (__VLS_ctx.AvatarIcon),
        ...{ class: "avatar" },
    });
    ;
}
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "change-tips flex-view" },
});
;
;
let __VLS_6;
aUpload;
const __VLS_7 = __VLS_asFunctionalComponent1(__VLS_6, new __VLS_6({
    name: "file",
    accept: "image/*",
    multiple: (false),
    beforeUpload: (__VLS_ctx.beforeUpload),
}));
const __VLS_8 = __VLS_7({
    name: "file",
    accept: "image/*",
    multiple: (false),
    beforeUpload: (__VLS_ctx.beforeUpload),
}, ...__VLS_functionalComponentArgsRest(__VLS_7));
const { default: __VLS_11 } = __VLS_9.slots;
__VLS_asFunctionalElement1(__VLS_intrinsics.label, __VLS_intrinsics.label)({});
[loading, tData, tData, tData, AvatarIcon, beforeUpload,];
var __VLS_9;
__VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
    ...{ class: "tip" },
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
    value: (__VLS_ctx.tData.form.nickname),
    placeholder: "请输入昵称",
    maxlength: "20",
    ...{ class: "input-dom" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
    ...{ class: "tip" },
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
    value: (__VLS_ctx.tData.form.mobile),
    placeholder: "请输入邮箱",
    maxlength: "100",
    ...{ class: "input-dom web-input" },
});
;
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
    value: (__VLS_ctx.tData.form.email),
    placeholder: "请输入邮箱",
    maxlength: "100",
    ...{ class: "input-dom web-input" },
});
;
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
__VLS_asFunctionalElement1(__VLS_intrinsics.textarea, __VLS_intrinsics.textarea)({
    value: (__VLS_ctx.tData.form.description),
    placeholder: "请输入简介",
    maxlength: "200",
    ...{ class: "intro" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
    ...{ class: "tip" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.submit();
            [tData, tData, tData, tData, submit,];
        } },
    ...{ class: "save mg" },
});
;
;
[];
var __VLS_3;
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
//# sourceMappingURL=userinfo-edit-view.vue.js.map