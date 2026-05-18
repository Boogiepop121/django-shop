import { listApi as listClassificationList } from '/@/api/index/classification';
import { listApi as listTagList } from '/@/api/index/tag';
import { listApi as listThingList } from '/@/api/index/thing';
import { BASE_URL } from "/@/store/constants";
import { useUserStore } from "/@/store";
const userStore = useUserStore();
const router = useRouter();
const contentData = reactive({
    selectX: 0,
    selectTagId: -1,
    cData: [],
    selectedKeys: [],
    tagData: [],
    loading: false,
    tabData: ['最新', '最热', '推荐'],
    selectTabIndex: 0,
    tabUnderLeft: 12,
    thingData: [],
    pageData: [],
    page: 1,
    total: 0,
    pageSize: 12,
});
onMounted(() => {
    initSider();
    getThingList({});
});
const initSider = () => {
    contentData.cData.push({ key: '-1', title: '全部' });
    listClassificationList().then(res => {
        res.data.forEach(item => {
            item.key = item.id;
            contentData.cData.push(item);
        });
    });
    listTagList().then(res => {
        contentData.tagData = res.data;
    });
};
const getSelectedKey = () => {
    if (contentData.selectedKeys.length > 0) {
        return contentData.selectedKeys[0];
    }
    else {
        return -1;
    }
};
const onSelect = (selectedKeys) => {
    contentData.selectedKeys = selectedKeys;
    console.log(contentData.selectedKeys[0]);
    if (contentData.selectedKeys.length > 0) {
        getThingList({ c: getSelectedKey() });
    }
    contentData.selectTagId = -1;
};
const clickTag = (index) => {
    contentData.selectedKeys = [];
    contentData.selectTagId = index;
    getThingList({ tag: contentData.selectTagId });
};
const selectTab = (index) => {
    contentData.selectTabIndex = index;
    contentData.tabUnderLeft = 12 + 50 * index;
    console.log(contentData.selectTabIndex);
    let sort = (index === 0 ? 'recent' : index === 1 ? 'hot' : 'recommend');
    const data = { sort: sort };
    if (contentData.selectTagId !== -1) {
        data['tag'] = contentData.selectTagId;
    }
    else {
        data['c'] = getSelectedKey();
    }
    getThingList(data);
};
const handleDetail = (item) => {
    let text = router.resolve({ name: 'detail', query: { id: item.id } });
    window.open(text.href, '_blank');
};
const changePage = (page) => {
    contentData.page = page;
    let start = (contentData.page - 1) * contentData.pageSize;
    contentData.pageData = contentData.thingData.slice(start, start + contentData.pageSize);
    console.log('第' + contentData.page + '页');
};
const getThingList = (data) => {
    contentData.loading = true;
    listThingList(data).then(res => {
        contentData.loading = false;
        res.data.forEach((item, index) => {
            if (item.cover) {
                item.cover = BASE_URL + item.cover;
            }
        });
        console.log(res);
        contentData.thingData = res.data;
        contentData.total = contentData.thingData.length;
        changePage(1);
    }).catch(err => {
        console.log(err);
        contentData.loading = false;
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
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "content" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "content-left" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "left-search-item" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.h4, __VLS_intrinsics.h4)({});
let __VLS_0;
aTree;
const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new __VLS_0({
    ...{ 'onSelect': {} },
    treeData: (__VLS_ctx.contentData.cData),
    selectedKeys: (__VLS_ctx.contentData.selectedKeys),
    ...{ style: {} },
}));
const __VLS_2 = __VLS_1({
    ...{ 'onSelect': {} },
    treeData: (__VLS_ctx.contentData.cData),
    selectedKeys: (__VLS_ctx.contentData.selectedKeys),
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
let __VLS_5;
const __VLS_6 = ({ select: {} },
    { onSelect: (__VLS_ctx.onSelect) });
var __VLS_3;
var __VLS_4;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "left-search-item" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.h4, __VLS_intrinsics.h4)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "tag-view tag-flex-view" },
});
;
;
for (const [item] of __VLS_vFor((__VLS_ctx.contentData.tagData))) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ onClick: (...[$event]) => {
                __VLS_ctx.clickTag(item.id);
                [contentData, contentData, contentData, onSelect, clickTag,];
            } },
        ...{ class: "tag" },
        ...{ class: ({ 'tag-select': __VLS_ctx.contentData.selectTagId === item.id }) },
        key: (item.id),
    });
    ;
    ;
    (item.title);
    [contentData,];
}
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "content-right" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "top-select-view flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "order-view" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "title" },
});
;
for (const [item, index] of __VLS_vFor((__VLS_ctx.contentData.tabData))) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ onClick: (...[$event]) => {
                __VLS_ctx.selectTab(index);
                [contentData, selectTab,];
            } },
        ...{ class: "tab" },
        ...{ class: (__VLS_ctx.contentData.selectTabIndex === index ? 'tab-select' : '') },
        key: (index),
    });
    ;
    (item);
    [contentData,];
}
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ style: ({ left: __VLS_ctx.contentData.tabUnderLeft + 'px' }) },
    ...{ class: "tab-underline" },
});
;
let __VLS_7;
aSpin;
const __VLS_8 = __VLS_asFunctionalComponent1(__VLS_7, new __VLS_7({
    spinning: (__VLS_ctx.contentData.loading),
    ...{ style: {} },
}));
const __VLS_9 = __VLS_8({
    spinning: (__VLS_ctx.contentData.loading),
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_8));
const { default: __VLS_12 } = __VLS_10.slots;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "pc-thing-list flex-view" },
});
;
;
for (const [item] of __VLS_vFor((__VLS_ctx.contentData.pageData))) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ onClick: (...[$event]) => {
                __VLS_ctx.handleDetail(item);
                [contentData, contentData, contentData, handleDetail,];
            } },
        key: (item.id),
        ...{ class: "thing-item item-column-3" },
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
if (__VLS_ctx.contentData.pageData.length <= 0 && !__VLS_ctx.contentData.loading) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "no-data" },
        ...{ style: {} },
    });
    ;
}
[contentData, contentData,];
var __VLS_10;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "page-view" },
    ...{ style: {} },
});
;
let __VLS_13;
aPagination;
const __VLS_14 = __VLS_asFunctionalComponent1(__VLS_13, new __VLS_13({
    ...{ 'onChange': {} },
    modelValue: (__VLS_ctx.contentData.page),
    size: "small",
    hideOnSinglePage: (true),
    defaultPageSize: (__VLS_ctx.contentData.pageSize),
    total: (__VLS_ctx.contentData.total),
    showSizeChanger: (false),
}));
const __VLS_15 = __VLS_14({
    ...{ 'onChange': {} },
    modelValue: (__VLS_ctx.contentData.page),
    size: "small",
    hideOnSinglePage: (true),
    defaultPageSize: (__VLS_ctx.contentData.pageSize),
    total: (__VLS_ctx.contentData.total),
    showSizeChanger: (false),
}, ...__VLS_functionalComponentArgsRest(__VLS_14));
let __VLS_18;
const __VLS_19 = ({ change: {} },
    { onChange: (__VLS_ctx.changePage) });
var __VLS_16;
var __VLS_17;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ style: {} },
});
[contentData, contentData, contentData, changePage,];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
//# sourceMappingURL=content.vue.js.map