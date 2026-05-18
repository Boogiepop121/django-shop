import { listApi as listThingList } from '/@/api/index/thing';
import { BASE_URL } from "/@/store/constants";
import { useUserStore } from "/@/store";
const userStore = useUserStore();
const router = useRouter();
const route = useRoute();
const tData = reactive({
    loading: false,
    keyword: '',
    thingData: [],
    pageData: [],
    page: 1,
    total: 0,
    pageSize: 20,
});
onMounted(() => {
    search();
});
watch(() => route.query, (newPath, oldPath) => {
    search();
}, { immediate: false });
const search = () => {
    tData.keyword = route.query.keyword.trim();
    getThingList({ 'keyword': tData.keyword });
};
const changePage = (page) => {
    tData.page = page;
    let start = (tData.page - 1) * tData.pageSize;
    tData.pageData = tData.thingData.slice(start, start + tData.pageSize);
    console.log('第' + tData.page + '页');
};
const handleDetail = (item) => {
    let text = router.resolve({ name: 'detail', query: { id: item.id } });
    window.open(text.href, '_blank');
};
const getThingList = (data) => {
    tData.loading = true;
    listThingList(data).then(res => {
        res.data.forEach((item, index) => {
            if (item.cover) {
                item.cover = BASE_URL + item.cover;
            }
        });
        tData.thingData = res.data;
        tData.total = tData.thingData.length;
        changePage(1);
        tData.loading = false;
    }).catch(err => {
        console.log(err);
        tData.loading = false;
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
    ...{ class: "content-margin" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.h1, __VLS_intrinsics.h1)({
    ...{ class: "search-name-box" },
});
;
(__VLS_ctx.tData.keyword);
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "search-tab-nav clearfix" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "tab-text" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "strong" },
});
;
(__VLS_ctx.tData.keyword);
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "content-list" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "thing-list" },
});
;
let __VLS_0;
aSpin;
const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new __VLS_0({
    spinning: (__VLS_ctx.tData.loading),
    ...{ style: {} },
}));
const __VLS_2 = __VLS_1({
    spinning: (__VLS_ctx.tData.loading),
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
const { default: __VLS_5 } = __VLS_3.slots;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "things flex-view" },
});
;
;
for (const [item] of __VLS_vFor((__VLS_ctx.tData.pageData))) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ onClick: (...[$event]) => {
                __VLS_ctx.handleDetail(item);
                [tData, tData, tData, tData, handleDetail,];
            } },
        ...{ class: "thing-item item-column-4" },
    });
    ;
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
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
    (item.title.substring(0, 12));
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "a-price-symbol" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "a-price" },
    });
    ;
    (item.price);
    [];
}
[];
var __VLS_3;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "page-view" },
    ...{ style: {} },
});
;
let __VLS_6;
aPagination;
const __VLS_7 = __VLS_asFunctionalComponent1(__VLS_6, new __VLS_6({
    ...{ 'onChange': {} },
    value: (__VLS_ctx.tData.page),
    size: "small",
    hideOnSinglePage: (true),
    defaultPageSize: (__VLS_ctx.tData.pageSize),
    total: (__VLS_ctx.tData.total),
}));
const __VLS_8 = __VLS_7({
    ...{ 'onChange': {} },
    value: (__VLS_ctx.tData.page),
    size: "small",
    hideOnSinglePage: (true),
    defaultPageSize: (__VLS_ctx.tData.pageSize),
    total: (__VLS_ctx.tData.total),
}, ...__VLS_functionalComponentArgsRest(__VLS_7));
let __VLS_11;
const __VLS_12 = ({ change: {} },
    { onChange: (__VLS_ctx.changePage) });
var __VLS_9;
var __VLS_10;
[tData, tData, tData, changePage,];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
//# sourceMappingURL=search-content-view.vue.js.map