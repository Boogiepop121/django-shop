import AvatarImg from '/@/assets/images/avatar.jpg';
import { useUserStore } from "/@/store";
const router = useRouter();
const userStore = useUserStore();
import { listUserCommentsApi } from '/@/api/index/comment';
import { BASE_URL } from "/@/store/constants";
import { getFormatTime } from '/@/utils';
const loading = ref(false);
const commentData = ref([]);
onMounted(() => {
    getCommentList();
});
const handleClickTitle = (record) => {
    let text = router.resolve({ name: 'detail', query: { id: record.thing } });
    window.open(text.href, '_blank');
};
const getCommentList = () => {
    loading.value = true;
    let userId = userStore.user_id;
    listUserCommentsApi({ userId: userId }).then(res => {
        res.data.forEach(item => {
            item.cover = BASE_URL + item.cover;
        });
        commentData.value = res.data;
        loading.value = false;
    }).catch(err => {
        message.error(err.msg || '网络异常');
        loading.value = false;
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
    ...{ class: "comment-view" },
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
    ...{ class: "comment-list" },
});
;
for (const [item] of __VLS_vFor((__VLS_ctx.commentData))) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "comment-item flex-view" },
    });
    ;
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.img)({
        src: (__VLS_ctx.AvatarImg),
        ...{ class: "avatar" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "infos" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "name flex-view" },
    });
    ;
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({
        ...{ onClick: (...[$event]) => {
                __VLS_ctx.handleClickTitle(item);
                [loading, commentData, AvatarImg, handleClickTitle,];
            } },
    });
    (item.title);
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "time" },
    });
    ;
    (__VLS_ctx.getFormatTime(item.commentTime, true));
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "content" },
    });
    ;
    (item.content);
    [getFormatTime,];
}
if (!__VLS_ctx.commentData || __VLS_ctx.commentData.length <= 0) {
    let __VLS_6;
    aEmpty;
    const __VLS_7 = __VLS_asFunctionalComponent1(__VLS_6, new __VLS_6({
        ...{ style: {} },
    }));
    const __VLS_8 = __VLS_7({
        ...{ style: {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_7));
}
[commentData, commentData,];
var __VLS_3;
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
//# sourceMappingURL=comment-view.vue.js.map