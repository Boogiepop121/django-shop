import AvatarImg from '/@/assets/images/avatar.jpg';
import MyOrderImg from '/@/assets/images/order-icon.svg';
import CommentIconImg from '/@/assets/images/order-thing-icon.svg';
import AddressIconImage from '/@/assets/images/order-address-icon.svg';
import PointIconImage from '/@/assets/images/order-point-icon.svg';
import SettingIconImage from '/@/assets/images/setting-icon.svg';
import SafeIconImage from '/@/assets/images/setting-safe-icon.svg';
import PushIconImage from '/@/assets/images/setting-push-icon.svg';
import MessageIconImage from '/@/assets/images/setting-msg-icon.svg';
import { getCollectThingListApi } from '/@/api/index/thing';
import { getWishThingListApi } from '/@/api/index/thing';
import { useUserStore } from '/@/store';
const userStore = useUserStore();
const router = useRouter();
let collectCount = ref(0);
let wishCount = ref(0);
onMounted(() => {
    getCollectThingList();
    getWishThingList();
});
const clickMenu = (name) => {
    router.push({ name: name });
};
const getCollectThingList = () => {
    let username = userStore.user_name;
    getCollectThingListApi({ username: username }).then(res => {
        collectCount.value = res.data.length;
    }).catch(err => {
        console.log(err.msg);
    });
};
const getWishThingList = () => {
    let username = userStore.user_name;
    getWishThingListApi({ username: username }).then(res => {
        wishCount.value = res.data.length;
    }).catch(err => {
        console.log(err.msg);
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
;
;
;
;
;
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "mine-infos-view" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "info-box flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.img, __VLS_intrinsics.img)({
    src: (__VLS_ctx.AvatarImg),
    ...{ class: "avatar-img" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "name-box" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.h2, __VLS_intrinsics.h2)({
    ...{ class: "nick" },
});
;
(__VLS_ctx.userStore.user_name);
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "age" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "give-point" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "counts-view" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "counts flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.clickMenu('collectThingView');
            [AvatarImg, userStore, clickMenu,];
        } },
    ...{ class: "fans-box flex-item" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "text" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "num" },
});
;
(__VLS_ctx.collectCount);
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "split-line" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.clickMenu('wishThingView');
            [clickMenu, collectCount,];
        } },
    ...{ class: "follow-box flex-item" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "text" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "num" },
});
;
(__VLS_ctx.wishCount);
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "order-box" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "title" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "list" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.clickMenu('orderView');
            [clickMenu, wishCount,];
        } },
    ...{ class: "mine-item flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.img)({
    src: (__VLS_ctx.MyOrderImg),
});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.clickMenu('commentView');
            [clickMenu, MyOrderImg,];
        } },
    ...{ class: "mine-item flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.img)({
    src: (__VLS_ctx.CommentIconImg),
});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.clickMenu('addressView');
            [clickMenu, CommentIconImg,];
        } },
    ...{ class: "mine-item flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.img)({
    src: (__VLS_ctx.AddressIconImage),
});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.clickMenu('scoreView');
            [clickMenu, AddressIconImage,];
        } },
    ...{ class: "mine-item flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.img)({
    src: (__VLS_ctx.PointIconImage),
});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "setting-box" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "title" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "list" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.clickMenu('userInfoEditView');
            [clickMenu, PointIconImage,];
        } },
    ...{ class: "mine-item flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.img)({
    src: (__VLS_ctx.SettingIconImage),
    alt: "编辑资料",
});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.clickMenu('securityView');
            [clickMenu, SettingIconImage,];
        } },
    ...{ class: "mine-item flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.img)({
    src: (__VLS_ctx.SafeIconImage),
    alt: "账号安全",
});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.clickMenu('pushView');
            [clickMenu, SafeIconImage,];
        } },
    ...{ class: "mine-item flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.img)({
    src: (__VLS_ctx.PushIconImage),
    alt: "推送设置",
});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.clickMenu('messageView');
            [clickMenu, PushIconImage,];
        } },
    ...{ class: "mine-item flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.img)({
    src: (__VLS_ctx.MessageIconImage),
    alt: "消息管理",
});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
[MessageIconImage,];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
//# sourceMappingURL=mine-infos-view.vue.js.map