import { listApi } from '/@/api/index/notice';
import { useUserStore } from "/@/store";
import logoImage from '/@/assets/images/k-logo.png';
import SearchIcon from '/@/assets/images/search-icon.svg';
import AvatarIcon from '/@/assets/images/avatar.jpg';
import MessageIcon from '/@/assets/images/message-icon.svg';
const router = useRouter();
const route = useRoute();
const userStore = useUserStore();
const keywordRef = ref();
let loading = ref(false);
let msgVisible = ref(false);
let msgData = ref([]);
onMounted(() => {
    getMessageList();
});
const getMessageList = () => {
    loading.value = true;
    listApi({}).then(res => {
        msgData.value = res.data;
        loading.value = false;
    }).catch(err => {
        console.log(err);
        loading.value = false;
    });
};
const search = () => {
    const keyword = keywordRef.value.value;
    if (route.name === 'search') {
        router.push({ name: 'search', query: { keyword: keyword } });
    }
    else {
        let text = router.resolve({ name: 'search', query: { keyword: keyword } });
        window.open(text.href, '_blank');
    }
};
const goLogin = () => {
    router.push({ name: 'login' });
};
const goUserCenter = (menuName) => {
    router.push({ name: menuName });
};
const quit = () => {
    userStore.logout().then(res => {
        router.push({ name: 'portal' });
    });
};
const onClose = () => {
    msgVisible.value = false;
};
const __VLS_ctx = {
    ...{},
    ...{},
};
let __VLS_components;
let __VLS_intrinsics;
let __VLS_directives;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "main-bar-view" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "logo" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.img)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.$router.push({ name: 'portal' });
            [$router,];
        } },
    src: (__VLS_ctx.logoImage),
    ...{ class: "search-icon" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "search-entry" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.img)({
    src: (__VLS_ctx.SearchIcon),
    ...{ class: "search-icon" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.input)({
    ...{ onKeyup: (__VLS_ctx.search) },
    placeholder: "输入关键词",
    ref: "keywordRef",
});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "right-view" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
    href: "/admin",
    target: "__black",
    type: "a-link",
    ...{ style: {} },
});
__VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.$router.push({ name: 'indexModules' });
            [$router, logoImage, SearchIcon, search,];
        } },
    type: "a-link",
    ...{ style: {} },
});
if (__VLS_ctx.userStore.user_token) {
    let __VLS_0;
    aDropdown;
    const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new __VLS_0({}));
    const __VLS_2 = __VLS_1({}, ...__VLS_functionalComponentArgsRest(__VLS_1));
    const { default: __VLS_5 } = __VLS_3.slots;
    __VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
        ...{ onClick: (e => e.preventDefault()) },
        ...{ class: "ant-dropdown-link" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.img, __VLS_intrinsics.img)({
        src: (__VLS_ctx.AvatarIcon),
        ...{ class: "self-img" },
    });
    ;
    {
        const { overlay: __VLS_6 } = __VLS_3.slots;
        let __VLS_7;
        aMenu;
        const __VLS_8 = __VLS_asFunctionalComponent1(__VLS_7, new __VLS_7({}));
        const __VLS_9 = __VLS_8({}, ...__VLS_functionalComponentArgsRest(__VLS_8));
        const { default: __VLS_12 } = __VLS_10.slots;
        let __VLS_13;
        aMenuItem;
        const __VLS_14 = __VLS_asFunctionalComponent1(__VLS_13, new __VLS_13({}));
        const __VLS_15 = __VLS_14({}, ...__VLS_functionalComponentArgsRest(__VLS_14));
        const { default: __VLS_18 } = __VLS_16.slots;
        __VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
            ...{ onClick: (...[$event]) => {
                    if (!(__VLS_ctx.userStore.user_token))
                        return;
                    __VLS_ctx.goUserCenter('orderView');
                    [userStore, AvatarIcon, goUserCenter,];
                } },
        });
        [];
        var __VLS_16;
        let __VLS_19;
        aMenuItem;
        const __VLS_20 = __VLS_asFunctionalComponent1(__VLS_19, new __VLS_19({}));
        const __VLS_21 = __VLS_20({}, ...__VLS_functionalComponentArgsRest(__VLS_20));
        const { default: __VLS_24 } = __VLS_22.slots;
        __VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
            ...{ onClick: (...[$event]) => {
                    if (!(__VLS_ctx.userStore.user_token))
                        return;
                    __VLS_ctx.goUserCenter('userInfoEditView');
                    [goUserCenter,];
                } },
        });
        [];
        var __VLS_22;
        let __VLS_25;
        aMenuItem;
        const __VLS_26 = __VLS_asFunctionalComponent1(__VLS_25, new __VLS_25({}));
        const __VLS_27 = __VLS_26({}, ...__VLS_functionalComponentArgsRest(__VLS_26));
        const { default: __VLS_30 } = __VLS_28.slots;
        __VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
            ...{ onClick: (...[$event]) => {
                    if (!(__VLS_ctx.userStore.user_token))
                        return;
                    __VLS_ctx.quit();
                    [quit,];
                } },
        });
        [];
        var __VLS_28;
        [];
        var __VLS_10;
        [];
    }
    [];
    var __VLS_3;
}
else {
    __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        ...{ onClick: (...[$event]) => {
                if (!!(__VLS_ctx.userStore.user_token))
                    return;
                __VLS_ctx.goLogin();
                [goLogin,];
            } },
        ...{ class: "login btn hidden-sm" },
    });
    ;
    ;
    ;
}
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.msgVisible = true;
            [msgVisible,];
        } },
    ...{ class: "right-icon" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.img)({
    src: (__VLS_ctx.MessageIcon),
});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "msg-point" },
    ...{ style: {} },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
let __VLS_31;
aDrawer;
const __VLS_32 = __VLS_asFunctionalComponent1(__VLS_31, new __VLS_31({
    ...{ 'onClose': {} },
    title: "我的消息",
    placement: "right",
    closable: (true),
    maskClosable: (true),
    visible: (__VLS_ctx.msgVisible),
}));
const __VLS_33 = __VLS_32({
    ...{ 'onClose': {} },
    title: "我的消息",
    placement: "right",
    closable: (true),
    maskClosable: (true),
    visible: (__VLS_ctx.msgVisible),
}, ...__VLS_functionalComponentArgsRest(__VLS_32));
let __VLS_36;
const __VLS_37 = ({ close: {} },
    { onClose: (__VLS_ctx.onClose) });
const { default: __VLS_38 } = __VLS_34.slots;
let __VLS_39;
aSpin;
const __VLS_40 = __VLS_asFunctionalComponent1(__VLS_39, new __VLS_39({
    spinning: (__VLS_ctx.loading),
    ...{ style: {} },
}));
const __VLS_41 = __VLS_40({
    spinning: (__VLS_ctx.loading),
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_40));
const { default: __VLS_44 } = __VLS_42.slots;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "list-content" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "notification-view" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "list" },
});
;
for (const [item] of __VLS_vFor((__VLS_ctx.msgData))) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "notification-item flex-view" },
    });
    ;
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "content-box" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "header" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "title-txt" },
    });
    ;
    (item.title);
    __VLS_asFunctionalElement1(__VLS_intrinsics.br)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "time" },
    });
    ;
    (item.create_time);
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "head-text" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "content" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({});
    (item.content);
    [msgVisible, MessageIcon, onClose, loading, msgData,];
}
[];
var __VLS_42;
[];
var __VLS_34;
var __VLS_35;
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
//# sourceMappingURL=header.vue.js.map