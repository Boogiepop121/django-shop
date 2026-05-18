import { message } from "ant-design-vue";
import { userOrderListApi } from '/@/api/index/order';
import { cancelUserOrderApi } from '/@/api/index/order';
import { BASE_URL } from "/@/store/constants";
import { useUserStore } from "/@/store";
const router = useRouter();
const route = useRoute();
const userStore = useUserStore();
const loading = ref(false);
const orderData = ref([]);
const orderStatus = ref('');
onMounted(() => {
    getOrderList();
});
const onTabChange = (key) => {
    console.log(key);
    if (key === '1') {
        orderStatus.value = '';
    }
    if (key === '2') {
        orderStatus.value = '1';
    }
    if (key === '3') {
        orderStatus.value = '2';
    }
    getOrderList();
};
const getOrderList = () => {
    loading.value = true;
    let userId = userStore.user_id;
    userOrderListApi({ userId: userId, orderStatus: orderStatus.value }).then(res => {
        res.data.forEach((item, index) => {
            if (item.cover) {
                item.cover = BASE_URL + item.cover;
            }
        });
        orderData.value = res.data;
        loading.value = false;
    }).catch(err => {
        console.log(err);
        loading.value = false;
    });
};
const handleDetail = (thingId) => {
    let text = router.resolve({ name: 'detail', query: { id: thingId } });
    window.open(text.href, '_blank');
};
const handleCancel = (item) => {
    cancelUserOrderApi({
        id: item.id
    }).then(res => {
        message.success('取消成功');
        getOrderList();
    }).catch(err => {
        message.error(err.msg || '取消失败');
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
for (const [item, index] of __VLS_vFor((__VLS_ctx.orderData))) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "order-item-view" },
        key: (index),
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "header flex-view" },
    });
    ;
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "left" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "text" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "num mg-4" },
    });
    ;
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "num" },
    });
    ;
    (item.order_number);
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "time" },
    });
    ;
    (item.order_time);
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "right" },
    });
    ;
    if (item.status === '1') {
        let __VLS_6;
        aPopconfirm;
        const __VLS_7 = __VLS_asFunctionalComponent1(__VLS_6, new __VLS_6({
            ...{ 'onConfirm': {} },
            title: "确定取消订单？",
            okText: "是",
            cancelText: "否",
        }));
        const __VLS_8 = __VLS_7({
            ...{ 'onConfirm': {} },
            title: "确定取消订单？",
            okText: "是",
            cancelText: "否",
        }, ...__VLS_functionalComponentArgsRest(__VLS_7));
        let __VLS_11;
        const __VLS_12 = ({ confirm: {} },
            { onConfirm: (...[$event]) => {
                    if (!(item.status === '1'))
                        return;
                    __VLS_ctx.handleCancel(item);
                    [loading, orderData, handleCancel,];
                } });
        const { default: __VLS_13 } = __VLS_9.slots;
        let __VLS_14;
        aButton;
        const __VLS_15 = __VLS_asFunctionalComponent1(__VLS_14, new __VLS_14({
            type: "primary",
            size: "small",
            ...{ style: {} },
        }));
        const __VLS_16 = __VLS_15({
            type: "primary",
            size: "small",
            ...{ style: {} },
        }, ...__VLS_functionalComponentArgsRest(__VLS_15));
        const { default: __VLS_19 } = __VLS_17.slots;
        [];
        var __VLS_17;
        [];
        var __VLS_9;
        var __VLS_10;
    }
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "text" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "state" },
    });
    ;
    (item.status === '1' ? '待支付' : item.status === '2' ? '已支付' : '已取消');
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "content flex-view" },
    });
    ;
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "left-list" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "list-item flex-view" },
    });
    ;
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.img, __VLS_intrinsics.img)({
        src: (item.cover),
        ...{ class: "thing-img" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "detail flex-between flex-view" },
    });
    ;
    ;
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "flex-between flex-top flex-view" },
    });
    ;
    ;
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.h2, __VLS_intrinsics.h2)({
        ...{ class: "name" },
    });
    ;
    (item.title);
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "count" },
    });
    ;
    (item.count);
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "flex-between flex-center flex-view" },
    });
    ;
    ;
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "type" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "price" },
    });
    ;
    (item.price);
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "right-info" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
        ...{ class: "title" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
        ...{ class: "name" },
    });
    ;
    (item.receiver_name);
    (item.receiver_phone);
    __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
        ...{ class: "text mg" },
    });
    ;
    ;
    (item.receiver_address);
    __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
        ...{ class: "title" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
        ...{ class: "text" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
        ...{ class: "title" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
        ...{ class: "text" },
    });
    ;
    (item.remark);
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "bottom flex-view" },
    });
    ;
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "left" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "text" },
    });
    ;
    (item.count);
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ onClick: (...[$event]) => {
                __VLS_ctx.handleDetail(item.thing);
                [handleDetail,];
            } },
        ...{ class: "open" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "right flex-view" },
    });
    ;
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "text" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "num" },
    });
    ;
    (item.price * item.count);
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "text" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "num" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "text" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "money" },
    });
    ;
    (item.price * item.count);
    [];
}
if (!__VLS_ctx.orderData || __VLS_ctx.orderData.length <= 0) {
    let __VLS_20;
    aEmpty;
    const __VLS_21 = __VLS_asFunctionalComponent1(__VLS_20, new __VLS_20({
        ...{ style: {} },
    }));
    const __VLS_22 = __VLS_21({
        ...{ style: {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_21));
}
[orderData, orderData,];
var __VLS_3;
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
//# sourceMappingURL=order-view.vue.js.map