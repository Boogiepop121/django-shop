import { message } from "ant-design-vue";
import Header from '/@/views/index/components/header.vue';
import Footer from '/@/views/index/components/footer.vue';
import AddIcon from '/@/assets/images/add.svg';
import WantIcon from '/@/assets/images/want-read-hover.svg';
import RecommendIcon from '/@/assets/images/recommend-hover.svg';
import ShareIcon from '/@/assets/images/share-icon.svg';
import WeiboShareIcon from '/@/assets/images/wb-share.svg';
import AvatarIcon from '/@/assets/images/avatar.jpg';
import { detailApi, listApi as listThingList, } from '/@/api/index/thing';
import { listThingCommentsApi, createApi as createCommentApi, likeApi } from '/@/api/index/comment';
import { addApi as addCartApi } from '/@/api/index/cart';
import { addApi as addCompareApi } from '/@/api/index/compare';
import { addWishUserApi } from '/@/api/index/thing';
import { addCollectUserApi } from '/@/api/index/thing';
import { BASE_URL } from "/@/store/constants";
import { useRoute, useRouter } from "vue-router/dist/vue-router";
import { useUserStore } from "/@/store";
import { getFormatTime } from "/@/utils";
const router = useRouter();
const route = useRoute();
const userStore = useUserStore();
let thingId = ref('');
let detailData = ref({});
let tabUnderLeft = ref(6);
let tabData = ref(['简介', '评论']);
let selectTabIndex = ref(0);
let commentData = ref([]);
let recommendData = ref([]);
let sortIndex = ref(0);
let order = ref('recent');
let commentRef = ref();
onMounted(() => {
    thingId.value = route.query.id.trim();
    getThingDetail();
    getRecommendThing();
    getCommentList();
});
const selectTab = (index) => {
    selectTabIndex.value = index;
    tabUnderLeft.value = 6 + 54 * index;
};
const getThingDetail = () => {
    detailApi({ id: thingId.value }).then(res => {
        detailData.value = res.data;
        detailData.value.cover = BASE_URL + detailData.value.cover;
    }).catch(err => {
        message.error('获取详情失败');
    });
};
const addToWish = () => {
    let username = userStore.user_name;
    if (username) {
        addWishUserApi({ thingId: thingId.value, username: username }).then(res => {
            message.success(res.msg);
            getThingDetail();
        }).catch(err => {
            console.log('操作失败');
        });
    }
    else {
        message.warn('请先登录');
    }
};
const collect = () => {
    let username = userStore.user_name;
    if (username) {
        addCollectUserApi({ thingId: thingId.value, username: username }).then(res => {
            message.success(res.msg);
            getThingDetail();
        }).catch(err => {
            console.log('收藏失败');
        });
    }
    else {
        message.warn('请先登录');
    }
};
const share = () => {
    let content = '分享一个非常好玩的网站 ' + window.location.href;
    let shareHref = 'http://service.weibo.com/share/share.php?title=' + content;
    window.open(shareHref);
};
const handleOrder = (detailData) => {
    console.log(detailData);
    const userId = userStore.user_id;
    router.push({ name: 'confirm',
        query: {
            id: detailData.id,
            title: detailData.title,
            cover: detailData.cover,
            price: detailData.price
        } });
};
const handleAddCart = (detailData) => {
    if (!userStore.user_id) {
        message.warn('请先登录');
        return;
    }
    addCartApi({ userId: userStore.user_id, thingId: detailData.id, count: 1 }).then(() => {
        message.success('已加入购物车');
    }).catch(err => message.error(err.msg || '加入失败'));
};
const handleAddCompare = () => {
    if (!userStore.user_id) {
        message.warn('请先登录');
        return;
    }
    addCompareApi({ userId: userStore.user_id, thingId: thingId.value }).then(() => {
        message.success('已加入对比');
    }).catch(err => message.error(err.msg || '加入失败'));
};
const getRecommendThing = () => {
    listThingList({ sort: 'recommend' }).then(res => {
        res.data.forEach((item, index) => {
            if (item.cover) {
                item.cover = BASE_URL + item.cover;
            }
        });
        console.log(res);
        recommendData.value = res.data.slice(0, 6);
    }).catch(err => {
        console.log(err);
    });
};
const handleDetail = (item) => {
    let text = router.resolve({ name: 'detail', query: { id: item.id } });
    window.open(text.href, '_blank');
};
const sendComment = () => {
    console.log(commentRef.value);
    let text = commentRef.value.value.trim();
    console.log(text);
    if (text.length <= 0) {
        return;
    }
    commentRef.value.value = '';
    let userId = userStore.user_id;
    if (userId) {
        createCommentApi({ content: text, thing: thingId.value, user: userId }).then(res => {
            getCommentList();
        }).catch(err => {
            console.log(err);
        });
    }
    else {
        message.warn('请先登录！');
        router.push({ name: 'login' });
    }
};
const like = (commentId) => {
    likeApi({ commentId: commentId }).then(res => {
        getCommentList();
    }).catch(err => {
        console.log(err);
    });
};
const getCommentList = () => {
    listThingCommentsApi({ thingId: thingId.value, order: order.value }).then(res => {
        commentData.value = res.data;
    }).catch(err => {
        console.log(err);
    });
};
const sortCommentList = (sortType) => {
    if (sortType === 'recent') {
        sortIndex.value = 0;
    }
    else {
        sortIndex.value = 1;
    }
    order.value = sortType;
    getCommentList();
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
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "detail" },
});
;
const __VLS_0 = Header;
const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new __VLS_0({}));
const __VLS_2 = __VLS_1({}, ...__VLS_functionalComponentArgsRest(__VLS_1));
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "detail-content" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "detail-content-top" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ style: {} },
});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "thing-infos-view" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "thing-infos" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "thing-img-box" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.img)({
    src: (__VLS_ctx.detailData.cover),
});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "thing-info-box" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "thing-state" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "state hidden-sm" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.h1, __VLS_intrinsics.h1)({
    ...{ class: "thing-name" },
});
;
(__VLS_ctx.detailData.title);
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "a-price-symbol" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "a-price" },
});
;
(__VLS_ctx.detailData.price);
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "translators flex-view" },
    ...{ style: {} },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "name" },
});
;
(__VLS_ctx.detailData.classification_title);
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "translators flex-view" },
    ...{ style: {} },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "name" },
});
;
(__VLS_ctx.detailData.repertory);
__VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.handleOrder(__VLS_ctx.detailData);
            [detailData, detailData, detailData, detailData, detailData, detailData, handleOrder,];
        } },
    ...{ class: "buy-btn" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.img)({
    src: (__VLS_ctx.AddIcon),
});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.handleAddCart(__VLS_ctx.detailData);
            [detailData, AddIcon, handleAddCart,];
        } },
    ...{ class: "buy-btn secondary" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "thing-counts hidden-sm" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.addToWish();
            [addToWish,];
        } },
    ...{ class: "count-item flex-view pointer" },
});
;
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "count-img" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.img)({
    src: (__VLS_ctx.WantIcon),
});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "count-box flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "count-text-box" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "count-title" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "count-num-box" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "num-text" },
});
;
(__VLS_ctx.detailData.wish_count);
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.collect();
            [detailData, WantIcon, collect,];
        } },
    ...{ class: "count-item flex-view pointer" },
});
;
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "count-img" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.img)({
    src: (__VLS_ctx.RecommendIcon),
});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "count-box flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "count-text-box" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "count-title" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "count-num-box" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "num-text" },
});
;
(__VLS_ctx.detailData.collect_count);
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.handleAddCompare();
            [detailData, RecommendIcon, handleAddCompare,];
        } },
    ...{ class: "count-item flex-view pointer" },
});
;
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "count-img" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.img)({
    src: (__VLS_ctx.ShareIcon),
});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "count-box flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "count-text-box" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "count-title" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "count-num-box" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "num-text" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.share();
            [ShareIcon, share,];
        } },
    ...{ class: "count-item flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "count-img" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.img)({
    src: (__VLS_ctx.ShareIcon),
});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "count-box flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "count-text-box" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "count-title" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "count-num-box" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "num-text" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.img)({
    src: (__VLS_ctx.WeiboShareIcon),
    ...{ class: "mg-l" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "detail-content-bottom" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "thing-content-view flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "main-content" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "order-view main-tab" },
});
;
;
for (const [item, index] of __VLS_vFor((__VLS_ctx.tabData))) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ onClick: (...[$event]) => {
                __VLS_ctx.selectTab(index);
                [ShareIcon, WeiboShareIcon, tabData, selectTab,];
            } },
        ...{ class: "tab" },
        ...{ class: (__VLS_ctx.selectTabIndex === index ? 'tab-select' : '') },
        key: (index),
    });
    ;
    (item);
    [selectTabIndex,];
}
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ style: ({ left: __VLS_ctx.tabUnderLeft + 'px' }) },
    ...{ class: "tab-underline" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "thing-intro" },
    ...{ class: (__VLS_ctx.selectTabIndex <= 0 ? '' : 'hide') },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
    ...{ class: "text" },
    ...{ style: {} },
});
;
(__VLS_ctx.detailData.description);
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "thing-comment" },
    ...{ class: (__VLS_ctx.selectTabIndex > 0 ? '' : 'hide') },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "title" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "publish flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.img, __VLS_intrinsics.img)({
    src: (__VLS_ctx.AvatarIcon),
    ...{ class: "mine-img" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.input, __VLS_intrinsics.input)({
    placeholder: "说点什么...",
    ...{ class: "content-input" },
    ref: "commentRef",
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.sendComment();
            [detailData, selectTabIndex, selectTabIndex, tabUnderLeft, AvatarIcon, sendComment,];
        } },
    ...{ class: "send-btn" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "tab-view flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "count-text" },
});
;
(__VLS_ctx.commentData.length);
if (__VLS_ctx.commentData.length > 0) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "tab-box flex-view" },
    });
    ;
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ onClick: (...[$event]) => {
                if (!(__VLS_ctx.commentData.length > 0))
                    return;
                __VLS_ctx.sortCommentList('recent');
                [commentData, commentData, sortCommentList,];
            } },
        ...{ class: (__VLS_ctx.sortIndex === 0 ? 'tab-select' : '') },
    });
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "line" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ onClick: (...[$event]) => {
                if (!(__VLS_ctx.commentData.length > 0))
                    return;
                __VLS_ctx.sortCommentList('hot');
                [sortCommentList, sortIndex,];
            } },
        ...{ class: (__VLS_ctx.sortIndex === 1 ? 'tab-select' : '') },
    });
}
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "comments-list" },
});
;
for (const [item] of __VLS_vFor((__VLS_ctx.commentData))) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "comment-item" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "flex-item flex-view" },
    });
    ;
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.img)({
        src: (__VLS_ctx.AvatarIcon),
        ...{ class: "avator" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "person" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "name" },
    });
    ;
    (item.username);
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "time" },
    });
    ;
    (item.comment_time);
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "float-right" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ onClick: (...[$event]) => {
                __VLS_ctx.like(item.id);
                [AvatarIcon, commentData, sortIndex, like,];
            } },
    });
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "num" },
    });
    ;
    (item.like_count);
    __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
        ...{ class: "comment-content" },
    });
    ;
    (item.content);
    [];
}
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "infinite-loading-container" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "infinite-status-prompt" },
    ...{ style: {} },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    slot: "no-results",
    ...{ class: "no-results" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "recommend" },
    ...{ style: {} },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "title" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "things" },
});
;
for (const [item] of __VLS_vFor((__VLS_ctx.recommendData))) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ onClick: (...[$event]) => {
                __VLS_ctx.handleDetail(item);
                [recommendData, handleDetail,];
            } },
        ...{ class: "thing-item thing-item" },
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
const __VLS_5 = Footer;
const __VLS_6 = __VLS_asFunctionalComponent1(__VLS_5, new __VLS_5({}));
const __VLS_7 = __VLS_6({}, ...__VLS_functionalComponentArgsRest(__VLS_6));
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
//# sourceMappingURL=detail.vue.js.map