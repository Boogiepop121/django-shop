import { message } from 'ant-design-vue';
import { getCollectThingListApi, removeCollectUserApi } from '/@/api/index/thing';
import { BASE_URL } from "/@/store/constants";
import { useUserStore } from "/@/store";
const router = useRouter();
const userStore = useUserStore();
const pageData = reactive({
    collectData: []
});
const loading = ref(false);
onMounted(() => {
    getCollectThingList();
});
const handleClickItem = (record) => {
    let text = router.resolve({ name: 'detail', query: { id: record.id } });
    window.open(text.href, '_blank');
};
const handleRemove = (record) => {
    let username = userStore.user_name;
    removeCollectUserApi({ username: username, thingId: record.id }).then(res => {
        message.success('移除成功');
        getCollectThingList();
    }).catch(err => {
        console.log(err);
    });
};
const getCollectThingList = () => {
    loading.value = true;
    let username = userStore.user_name;
    getCollectThingListApi({ username: username }).then(res => {
        res.data.forEach(item => {
            item.cover = BASE_URL + item.cover;
        });
        console.log(res.data);
        pageData.collectData = res.data;
        loading.value = false;
    }).catch(err => {
        console.log(err.msg);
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
    role: "tablist",
    ...{ class: "list-tabs-view flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "list-content" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "collect-thing-view" },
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
    ...{ class: "thing-list flex-view" },
});
;
;
for (const [item, index] of __VLS_vFor((__VLS_ctx.pageData.collectData))) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "thing-item item-column-3" },
        key: (index),
    });
    ;
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ onClick: (...[$event]) => {
                __VLS_ctx.handleRemove(item);
                [loading, pageData, handleRemove,];
            } },
        ...{ class: "remove" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ onClick: (...[$event]) => {
                __VLS_ctx.handleClickItem(item);
                [handleClickItem,];
            } },
        ...{ class: "img-view" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.img)({
        src: (item.cover),
    });
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "info-view" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({
        ...{ class: "thing-name" },
    });
    ;
    (item.title);
    if (item.author) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
            ...{ class: "authors" },
        });
        ;
        (item.author);
    }
    if (item.translator) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
            ...{ class: "translators" },
        });
        ;
        (item.translator);
    }
    [];
}
if (!__VLS_ctx.pageData.collectData || __VLS_ctx.pageData.collectData.length <= 0) {
    let __VLS_6;
    aEmpty;
    const __VLS_7 = __VLS_asFunctionalComponent1(__VLS_6, new __VLS_6({
        ...{ style: {} },
    }));
    const __VLS_8 = __VLS_7({
        ...{ style: {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_7));
}
[pageData, pageData,];
var __VLS_3;
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
//# sourceMappingURL=collect-thing-view.vue.js.map