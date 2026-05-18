import { computed, onMounted, ref } from 'vue';
import { message } from 'ant-design-vue';
import Header from '/@/views/index/components/header.vue';
import Footer from '/@/views/index/components/footer.vue';
import { useUserStore } from '/@/store';
import * as cartApi from '/@/api/index/cart';
import * as couponApi from '/@/api/index/coupon';
import * as scoreApi from '/@/api/index/score';
import * as seckillApi from '/@/api/index/seckill';
import * as groupbuyApi from '/@/api/index/groupbuy';
import * as refundApi from '/@/api/index/refund';
import * as qaApi from '/@/api/index/qa';
import * as compareApi from '/@/api/index/compare';
import * as paymentApi from '/@/api/index/payment';
import * as deliveryApi from '/@/api/index/delivery';
const userStore = useUserStore(), activeKey = ref('cart'), userId = computed(() => userStore.user_id);
const cartList = ref([]), couponList = ref([]), myCouponList = ref([]), scoreProducts = ref([]), scoreLogs = ref([]), seckillList = ref([]), groupbuyList = ref([]), teamList = ref([]), refundList = ref([]), questionList = ref([]), compareList = ref([]), paymentList = ref([]), deliveryList = ref([]), qaThingId = ref(''), questionText = ref('');
const cols = (arr) => arr.map((x) => typeof x === 'string' ? { title: x, dataIndex: x } : x);
const cartColumns = cols(['title', 'price', 'count', { title: '操作', key: 'operation' }]), couponColumns = cols(['title', 'threshold_amount', 'discount_amount', { title: '操作', key: 'operation' }]), myCouponColumns = cols(['title', 'discount_amount', 'status']), scoreProductColumns = cols(['title', 'score', 'stock', { title: '操作', key: 'operation' }]), scoreLogColumns = cols(['score', 'action', 'description', 'create_time']), seckillColumns = cols(['title', 'thing_title', 'seckill_price', 'stock', { title: '操作', key: 'operation' }]), groupbuyColumns = cols(['title', 'thing_title', 'group_price', 'people_count', { title: '操作', key: 'operation' }]), teamColumns = cols(['activity_title', 'leader_name', 'status', { title: '操作', key: 'operation' }]), refundColumns = cols(['order_number', 'amount', 'reason', 'status']), questionColumns = cols(['thing_title', 'username', 'content', 'status']), compareColumns = cols(['title', 'price', 'repertory', 'score', { title: '操作', key: 'operation' }]), paymentColumns = cols(['payment_number', 'order_number', 'amount', 'status', { title: '操作', key: 'operation' }]), deliveryColumns = cols(['order_number', 'company', 'tracking_no', 'status', { title: '操作', key: 'operation' }]);
const cartTotal = computed(() => cartList.value.reduce((s, i) => s + Number(i.price || 0) * Number(i.count || 0), 0).toFixed(2));
const requireLogin = () => userId.value ? true : (message.warn('请先登录'), false);
const loadCart = () => requireLogin() && cartApi.listApi({ userId: userId.value }).then(r => cartList.value = r.data || []);
const updateCart = (r) => cartApi.updateApi({ id: r.id }, { count: r.count }).then(() => message.success('已更新'));
const deleteCart = (id) => cartApi.deleteApi({ id }).then(() => { message.success('已删除'); loadCart(); });
const clearCart = () => requireLogin() && cartApi.clearApi({ userId: userId.value }).then(() => { message.success('已清空'); loadCart(); });
const loadCoupon = () => { couponApi.listApi().then(r => couponList.value = r.data || []); requireLogin() && couponApi.myApi({ userId: userId.value }).then(r => myCouponList.value = r.data || []); };
const receiveCoupon = (couponId) => requireLogin() && couponApi.receiveApi({ userId: userId.value, couponId }).then(() => { message.success('领取成功'); loadCoupon(); });
const loadScore = () => { scoreApi.productListApi().then(r => scoreProducts.value = r.data || []); requireLogin() && scoreApi.logListApi({ userId: userId.value }).then(r => scoreLogs.value = r.data || []); };
const exchangeScore = (productId) => requireLogin() && scoreApi.exchangeApi({ userId: userId.value, productId }).then(() => { message.success('兑换成功'); loadScore(); });
const loadSeckill = () => seckillApi.listApi().then(r => seckillList.value = r.data || []);
const buySeckill = (activityId) => requireLogin() && seckillApi.buyApi({ userId: userId.value, activityId, count: 1 }).then(() => message.success('秒杀订单已创建'));
const loadGroupbuy = () => { groupbuyApi.listApi().then(r => groupbuyList.value = r.data || []); groupbuyApi.teamListApi().then(r => teamList.value = r.data || []); };
const startGroupbuy = (activityId) => requireLogin() && groupbuyApi.startApi({ userId: userId.value, activityId }).then(() => { message.success('开团成功'); loadGroupbuy(); });
const joinGroupbuy = (teamId) => requireLogin() && groupbuyApi.joinApi({ userId: userId.value, teamId }).then(() => { message.success('参团成功'); loadGroupbuy(); });
const loadRefund = () => requireLogin() && refundApi.listApi({ userId: userId.value }).then(r => refundList.value = r.data || []);
const loadQa = () => qaApi.questionListApi({}).then(r => questionList.value = r.data || []);
const createQuestion = () => requireLogin() && qaApi.questionCreateApi({ user: userId.value, thing: qaThingId.value, content: questionText.value }).then(() => { message.success('提问成功'); questionText.value = ''; loadQa(); });
const loadCompare = () => requireLogin() && compareApi.listApi({ userId: userId.value }).then(r => compareList.value = r.data || []);
const deleteCompare = (id) => compareApi.deleteApi({ id }).then(() => { message.success('已移除'); loadCompare(); });
const loadPayment = () => requireLogin() && paymentApi.listApi({ userId: userId.value }).then(r => paymentList.value = r.data || []);
const pay = (id) => paymentApi.payApi({ id }).then(() => { message.success('支付成功'); loadPayment(); });
const loadDelivery = () => deliveryApi.listApi({}).then(r => deliveryList.value = r.data || []);
const receiveDelivery = (orderId) => deliveryApi.receiveApi({ orderId }).then(() => { message.success('确认收货成功'); loadDelivery(); });
const loadActive = () => ({ cart: loadCart, coupon: loadCoupon, score: loadScore, seckill: loadSeckill, groupbuy: loadGroupbuy, refund: loadRefund, qa: loadQa, compare: loadCompare, payment: loadPayment, delivery: loadDelivery }[activeKey.value]?.());
onMounted(loadActive);
const __VLS_ctx = {
    ...{},
    ...{},
};
let __VLS_components;
let __VLS_intrinsics;
let __VLS_directives;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "module-page" },
});
;
const __VLS_0 = Header;
const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new __VLS_0({}));
const __VLS_2 = __VLS_1({}, ...__VLS_functionalComponentArgsRest(__VLS_1));
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "content" },
});
;
let __VLS_5;
aTabs;
const __VLS_6 = __VLS_asFunctionalComponent1(__VLS_5, new __VLS_5({
    ...{ 'onChange': {} },
    activeKey: (__VLS_ctx.activeKey),
}));
const __VLS_7 = __VLS_6({
    ...{ 'onChange': {} },
    activeKey: (__VLS_ctx.activeKey),
}, ...__VLS_functionalComponentArgsRest(__VLS_6));
let __VLS_10;
const __VLS_11 = ({ change: {} },
    { onChange: (__VLS_ctx.loadActive) });
const { default: __VLS_12 } = __VLS_8.slots;
let __VLS_13;
aTabPane;
const __VLS_14 = __VLS_asFunctionalComponent1(__VLS_13, new __VLS_13({
    key: "cart",
    tab: "购物车",
}));
const __VLS_15 = __VLS_14({
    key: "cart",
    tab: "购物车",
}, ...__VLS_functionalComponentArgsRest(__VLS_14));
const { default: __VLS_18 } = __VLS_16.slots;
let __VLS_19;
aSpace;
const __VLS_20 = __VLS_asFunctionalComponent1(__VLS_19, new __VLS_19({
    ...{ class: "toolbar" },
}));
const __VLS_21 = __VLS_20({
    ...{ class: "toolbar" },
}, ...__VLS_functionalComponentArgsRest(__VLS_20));
;
const { default: __VLS_24 } = __VLS_22.slots;
let __VLS_25;
aButton;
const __VLS_26 = __VLS_asFunctionalComponent1(__VLS_25, new __VLS_25({
    ...{ 'onClick': {} },
    type: "primary",
}));
const __VLS_27 = __VLS_26({
    ...{ 'onClick': {} },
    type: "primary",
}, ...__VLS_functionalComponentArgsRest(__VLS_26));
let __VLS_30;
const __VLS_31 = ({ click: {} },
    { onClick: (__VLS_ctx.loadCart) });
const { default: __VLS_32 } = __VLS_28.slots;
[activeKey, loadActive, loadCart,];
var __VLS_28;
var __VLS_29;
let __VLS_33;
aButton;
const __VLS_34 = __VLS_asFunctionalComponent1(__VLS_33, new __VLS_33({
    ...{ 'onClick': {} },
    danger: true,
}));
const __VLS_35 = __VLS_34({
    ...{ 'onClick': {} },
    danger: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_34));
let __VLS_38;
const __VLS_39 = ({ click: {} },
    { onClick: (__VLS_ctx.clearCart) });
const { default: __VLS_40 } = __VLS_36.slots;
[clearCart,];
var __VLS_36;
var __VLS_37;
[];
var __VLS_22;
let __VLS_41;
aTable;
const __VLS_42 = __VLS_asFunctionalComponent1(__VLS_41, new __VLS_41({
    rowKey: "id",
    columns: (__VLS_ctx.cartColumns),
    dataSource: (__VLS_ctx.cartList),
}));
const __VLS_43 = __VLS_42({
    rowKey: "id",
    columns: (__VLS_ctx.cartColumns),
    dataSource: (__VLS_ctx.cartList),
}, ...__VLS_functionalComponentArgsRest(__VLS_42));
const { default: __VLS_46 } = __VLS_44.slots;
{
    const { bodyCell: __VLS_47 } = __VLS_44.slots;
    const [{ record, column }] = __VLS_vSlot(__VLS_47);
    if (column.key === 'operation') {
        let __VLS_48;
        aSpace;
        const __VLS_49 = __VLS_asFunctionalComponent1(__VLS_48, new __VLS_48({}));
        const __VLS_50 = __VLS_49({}, ...__VLS_functionalComponentArgsRest(__VLS_49));
        const { default: __VLS_53 } = __VLS_51.slots;
        let __VLS_54;
        aInputNumber;
        const __VLS_55 = __VLS_asFunctionalComponent1(__VLS_54, new __VLS_54({
            ...{ 'onChange': {} },
            value: (record.count),
            min: (1),
        }));
        const __VLS_56 = __VLS_55({
            ...{ 'onChange': {} },
            value: (record.count),
            min: (1),
        }, ...__VLS_functionalComponentArgsRest(__VLS_55));
        let __VLS_59;
        const __VLS_60 = ({ change: {} },
            { onChange: (...[$event]) => {
                    if (!(column.key === 'operation'))
                        return;
                    __VLS_ctx.updateCart(record);
                    [cartColumns, cartList, updateCart,];
                } });
        var __VLS_57;
        var __VLS_58;
        let __VLS_61;
        aButton;
        const __VLS_62 = __VLS_asFunctionalComponent1(__VLS_61, new __VLS_61({
            ...{ 'onClick': {} },
            danger: true,
            size: "small",
        }));
        const __VLS_63 = __VLS_62({
            ...{ 'onClick': {} },
            danger: true,
            size: "small",
        }, ...__VLS_functionalComponentArgsRest(__VLS_62));
        let __VLS_66;
        const __VLS_67 = ({ click: {} },
            { onClick: (...[$event]) => {
                    if (!(column.key === 'operation'))
                        return;
                    __VLS_ctx.deleteCart(record.id);
                    [deleteCart,];
                } });
        const { default: __VLS_68 } = __VLS_64.slots;
        [];
        var __VLS_64;
        var __VLS_65;
        [];
        var __VLS_51;
    }
    [];
}
[];
var __VLS_44;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "summary" },
});
;
(__VLS_ctx.cartTotal);
[cartTotal,];
var __VLS_16;
let __VLS_69;
aTabPane;
const __VLS_70 = __VLS_asFunctionalComponent1(__VLS_69, new __VLS_69({
    key: "coupon",
    tab: "优惠券",
}));
const __VLS_71 = __VLS_70({
    key: "coupon",
    tab: "优惠券",
}, ...__VLS_functionalComponentArgsRest(__VLS_70));
const { default: __VLS_74 } = __VLS_72.slots;
let __VLS_75;
aTable;
const __VLS_76 = __VLS_asFunctionalComponent1(__VLS_75, new __VLS_75({
    rowKey: "id",
    columns: (__VLS_ctx.couponColumns),
    dataSource: (__VLS_ctx.couponList),
}));
const __VLS_77 = __VLS_76({
    rowKey: "id",
    columns: (__VLS_ctx.couponColumns),
    dataSource: (__VLS_ctx.couponList),
}, ...__VLS_functionalComponentArgsRest(__VLS_76));
const { default: __VLS_80 } = __VLS_78.slots;
{
    const { bodyCell: __VLS_81 } = __VLS_78.slots;
    const [{ record, column }] = __VLS_vSlot(__VLS_81);
    if (column.key === 'operation') {
        let __VLS_82;
        aButton;
        const __VLS_83 = __VLS_asFunctionalComponent1(__VLS_82, new __VLS_82({
            ...{ 'onClick': {} },
            size: "small",
            type: "primary",
        }));
        const __VLS_84 = __VLS_83({
            ...{ 'onClick': {} },
            size: "small",
            type: "primary",
        }, ...__VLS_functionalComponentArgsRest(__VLS_83));
        let __VLS_87;
        const __VLS_88 = ({ click: {} },
            { onClick: (...[$event]) => {
                    if (!(column.key === 'operation'))
                        return;
                    __VLS_ctx.receiveCoupon(record.id);
                    [couponColumns, couponList, receiveCoupon,];
                } });
        const { default: __VLS_89 } = __VLS_85.slots;
        [];
        var __VLS_85;
        var __VLS_86;
    }
    [];
}
[];
var __VLS_78;
__VLS_asFunctionalElement1(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({});
let __VLS_90;
aTable;
const __VLS_91 = __VLS_asFunctionalComponent1(__VLS_90, new __VLS_90({
    rowKey: "id",
    columns: (__VLS_ctx.myCouponColumns),
    dataSource: (__VLS_ctx.myCouponList),
}));
const __VLS_92 = __VLS_91({
    rowKey: "id",
    columns: (__VLS_ctx.myCouponColumns),
    dataSource: (__VLS_ctx.myCouponList),
}, ...__VLS_functionalComponentArgsRest(__VLS_91));
[myCouponColumns, myCouponList,];
var __VLS_72;
let __VLS_95;
aTabPane;
const __VLS_96 = __VLS_asFunctionalComponent1(__VLS_95, new __VLS_95({
    key: "score",
    tab: "积分商城",
}));
const __VLS_97 = __VLS_96({
    key: "score",
    tab: "积分商城",
}, ...__VLS_functionalComponentArgsRest(__VLS_96));
const { default: __VLS_100 } = __VLS_98.slots;
let __VLS_101;
aTable;
const __VLS_102 = __VLS_asFunctionalComponent1(__VLS_101, new __VLS_101({
    rowKey: "id",
    columns: (__VLS_ctx.scoreProductColumns),
    dataSource: (__VLS_ctx.scoreProducts),
}));
const __VLS_103 = __VLS_102({
    rowKey: "id",
    columns: (__VLS_ctx.scoreProductColumns),
    dataSource: (__VLS_ctx.scoreProducts),
}, ...__VLS_functionalComponentArgsRest(__VLS_102));
const { default: __VLS_106 } = __VLS_104.slots;
{
    const { bodyCell: __VLS_107 } = __VLS_104.slots;
    const [{ record, column }] = __VLS_vSlot(__VLS_107);
    if (column.key === 'operation') {
        let __VLS_108;
        aButton;
        const __VLS_109 = __VLS_asFunctionalComponent1(__VLS_108, new __VLS_108({
            ...{ 'onClick': {} },
            size: "small",
            type: "primary",
        }));
        const __VLS_110 = __VLS_109({
            ...{ 'onClick': {} },
            size: "small",
            type: "primary",
        }, ...__VLS_functionalComponentArgsRest(__VLS_109));
        let __VLS_113;
        const __VLS_114 = ({ click: {} },
            { onClick: (...[$event]) => {
                    if (!(column.key === 'operation'))
                        return;
                    __VLS_ctx.exchangeScore(record.id);
                    [scoreProductColumns, scoreProducts, exchangeScore,];
                } });
        const { default: __VLS_115 } = __VLS_111.slots;
        [];
        var __VLS_111;
        var __VLS_112;
    }
    [];
}
[];
var __VLS_104;
__VLS_asFunctionalElement1(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({});
let __VLS_116;
aTable;
const __VLS_117 = __VLS_asFunctionalComponent1(__VLS_116, new __VLS_116({
    rowKey: "id",
    columns: (__VLS_ctx.scoreLogColumns),
    dataSource: (__VLS_ctx.scoreLogs),
}));
const __VLS_118 = __VLS_117({
    rowKey: "id",
    columns: (__VLS_ctx.scoreLogColumns),
    dataSource: (__VLS_ctx.scoreLogs),
}, ...__VLS_functionalComponentArgsRest(__VLS_117));
[scoreLogColumns, scoreLogs,];
var __VLS_98;
let __VLS_121;
aTabPane;
const __VLS_122 = __VLS_asFunctionalComponent1(__VLS_121, new __VLS_121({
    key: "seckill",
    tab: "秒杀",
}));
const __VLS_123 = __VLS_122({
    key: "seckill",
    tab: "秒杀",
}, ...__VLS_functionalComponentArgsRest(__VLS_122));
const { default: __VLS_126 } = __VLS_124.slots;
let __VLS_127;
aTable;
const __VLS_128 = __VLS_asFunctionalComponent1(__VLS_127, new __VLS_127({
    rowKey: "id",
    columns: (__VLS_ctx.seckillColumns),
    dataSource: (__VLS_ctx.seckillList),
}));
const __VLS_129 = __VLS_128({
    rowKey: "id",
    columns: (__VLS_ctx.seckillColumns),
    dataSource: (__VLS_ctx.seckillList),
}, ...__VLS_functionalComponentArgsRest(__VLS_128));
const { default: __VLS_132 } = __VLS_130.slots;
{
    const { bodyCell: __VLS_133 } = __VLS_130.slots;
    const [{ record, column }] = __VLS_vSlot(__VLS_133);
    if (column.key === 'operation') {
        let __VLS_134;
        aButton;
        const __VLS_135 = __VLS_asFunctionalComponent1(__VLS_134, new __VLS_134({
            ...{ 'onClick': {} },
            size: "small",
            type: "primary",
        }));
        const __VLS_136 = __VLS_135({
            ...{ 'onClick': {} },
            size: "small",
            type: "primary",
        }, ...__VLS_functionalComponentArgsRest(__VLS_135));
        let __VLS_139;
        const __VLS_140 = ({ click: {} },
            { onClick: (...[$event]) => {
                    if (!(column.key === 'operation'))
                        return;
                    __VLS_ctx.buySeckill(record.id);
                    [seckillColumns, seckillList, buySeckill,];
                } });
        const { default: __VLS_141 } = __VLS_137.slots;
        [];
        var __VLS_137;
        var __VLS_138;
    }
    [];
}
[];
var __VLS_130;
[];
var __VLS_124;
let __VLS_142;
aTabPane;
const __VLS_143 = __VLS_asFunctionalComponent1(__VLS_142, new __VLS_142({
    key: "groupbuy",
    tab: "拼团",
}));
const __VLS_144 = __VLS_143({
    key: "groupbuy",
    tab: "拼团",
}, ...__VLS_functionalComponentArgsRest(__VLS_143));
const { default: __VLS_147 } = __VLS_145.slots;
let __VLS_148;
aTable;
const __VLS_149 = __VLS_asFunctionalComponent1(__VLS_148, new __VLS_148({
    rowKey: "id",
    columns: (__VLS_ctx.groupbuyColumns),
    dataSource: (__VLS_ctx.groupbuyList),
}));
const __VLS_150 = __VLS_149({
    rowKey: "id",
    columns: (__VLS_ctx.groupbuyColumns),
    dataSource: (__VLS_ctx.groupbuyList),
}, ...__VLS_functionalComponentArgsRest(__VLS_149));
const { default: __VLS_153 } = __VLS_151.slots;
{
    const { bodyCell: __VLS_154 } = __VLS_151.slots;
    const [{ record, column }] = __VLS_vSlot(__VLS_154);
    if (column.key === 'operation') {
        let __VLS_155;
        aButton;
        const __VLS_156 = __VLS_asFunctionalComponent1(__VLS_155, new __VLS_155({
            ...{ 'onClick': {} },
            size: "small",
            type: "primary",
        }));
        const __VLS_157 = __VLS_156({
            ...{ 'onClick': {} },
            size: "small",
            type: "primary",
        }, ...__VLS_functionalComponentArgsRest(__VLS_156));
        let __VLS_160;
        const __VLS_161 = ({ click: {} },
            { onClick: (...[$event]) => {
                    if (!(column.key === 'operation'))
                        return;
                    __VLS_ctx.startGroupbuy(record.id);
                    [groupbuyColumns, groupbuyList, startGroupbuy,];
                } });
        const { default: __VLS_162 } = __VLS_158.slots;
        [];
        var __VLS_158;
        var __VLS_159;
    }
    [];
}
[];
var __VLS_151;
__VLS_asFunctionalElement1(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({});
let __VLS_163;
aTable;
const __VLS_164 = __VLS_asFunctionalComponent1(__VLS_163, new __VLS_163({
    rowKey: "id",
    columns: (__VLS_ctx.teamColumns),
    dataSource: (__VLS_ctx.teamList),
}));
const __VLS_165 = __VLS_164({
    rowKey: "id",
    columns: (__VLS_ctx.teamColumns),
    dataSource: (__VLS_ctx.teamList),
}, ...__VLS_functionalComponentArgsRest(__VLS_164));
const { default: __VLS_168 } = __VLS_166.slots;
{
    const { bodyCell: __VLS_169 } = __VLS_166.slots;
    const [{ record, column }] = __VLS_vSlot(__VLS_169);
    if (column.key === 'operation') {
        let __VLS_170;
        aButton;
        const __VLS_171 = __VLS_asFunctionalComponent1(__VLS_170, new __VLS_170({
            ...{ 'onClick': {} },
            size: "small",
        }));
        const __VLS_172 = __VLS_171({
            ...{ 'onClick': {} },
            size: "small",
        }, ...__VLS_functionalComponentArgsRest(__VLS_171));
        let __VLS_175;
        const __VLS_176 = ({ click: {} },
            { onClick: (...[$event]) => {
                    if (!(column.key === 'operation'))
                        return;
                    __VLS_ctx.joinGroupbuy(record.id);
                    [teamColumns, teamList, joinGroupbuy,];
                } });
        const { default: __VLS_177 } = __VLS_173.slots;
        [];
        var __VLS_173;
        var __VLS_174;
    }
    [];
}
[];
var __VLS_166;
[];
var __VLS_145;
let __VLS_178;
aTabPane;
const __VLS_179 = __VLS_asFunctionalComponent1(__VLS_178, new __VLS_178({
    key: "refund",
    tab: "售后",
}));
const __VLS_180 = __VLS_179({
    key: "refund",
    tab: "售后",
}, ...__VLS_functionalComponentArgsRest(__VLS_179));
const { default: __VLS_183 } = __VLS_181.slots;
let __VLS_184;
aTable;
const __VLS_185 = __VLS_asFunctionalComponent1(__VLS_184, new __VLS_184({
    rowKey: "id",
    columns: (__VLS_ctx.refundColumns),
    dataSource: (__VLS_ctx.refundList),
}));
const __VLS_186 = __VLS_185({
    rowKey: "id",
    columns: (__VLS_ctx.refundColumns),
    dataSource: (__VLS_ctx.refundList),
}, ...__VLS_functionalComponentArgsRest(__VLS_185));
[refundColumns, refundList,];
var __VLS_181;
let __VLS_189;
aTabPane;
const __VLS_190 = __VLS_asFunctionalComponent1(__VLS_189, new __VLS_189({
    key: "qa",
    tab: "问答",
}));
const __VLS_191 = __VLS_190({
    key: "qa",
    tab: "问答",
}, ...__VLS_functionalComponentArgsRest(__VLS_190));
const { default: __VLS_194 } = __VLS_192.slots;
let __VLS_195;
aSpace;
const __VLS_196 = __VLS_asFunctionalComponent1(__VLS_195, new __VLS_195({
    ...{ class: "toolbar" },
}));
const __VLS_197 = __VLS_196({
    ...{ class: "toolbar" },
}, ...__VLS_functionalComponentArgsRest(__VLS_196));
;
const { default: __VLS_200 } = __VLS_198.slots;
let __VLS_201;
aInput;
const __VLS_202 = __VLS_asFunctionalComponent1(__VLS_201, new __VLS_201({
    value: (__VLS_ctx.qaThingId),
    placeholder: "商品ID",
    ...{ style: {} },
}));
const __VLS_203 = __VLS_202({
    value: (__VLS_ctx.qaThingId),
    placeholder: "商品ID",
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_202));
let __VLS_206;
aInput;
const __VLS_207 = __VLS_asFunctionalComponent1(__VLS_206, new __VLS_206({
    value: (__VLS_ctx.questionText),
    placeholder: "请输入问题",
    ...{ style: {} },
}));
const __VLS_208 = __VLS_207({
    value: (__VLS_ctx.questionText),
    placeholder: "请输入问题",
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_207));
let __VLS_211;
aButton;
const __VLS_212 = __VLS_asFunctionalComponent1(__VLS_211, new __VLS_211({
    ...{ 'onClick': {} },
    type: "primary",
}));
const __VLS_213 = __VLS_212({
    ...{ 'onClick': {} },
    type: "primary",
}, ...__VLS_functionalComponentArgsRest(__VLS_212));
let __VLS_216;
const __VLS_217 = ({ click: {} },
    { onClick: (__VLS_ctx.createQuestion) });
const { default: __VLS_218 } = __VLS_214.slots;
[qaThingId, questionText, createQuestion,];
var __VLS_214;
var __VLS_215;
[];
var __VLS_198;
let __VLS_219;
aTable;
const __VLS_220 = __VLS_asFunctionalComponent1(__VLS_219, new __VLS_219({
    rowKey: "id",
    columns: (__VLS_ctx.questionColumns),
    dataSource: (__VLS_ctx.questionList),
}));
const __VLS_221 = __VLS_220({
    rowKey: "id",
    columns: (__VLS_ctx.questionColumns),
    dataSource: (__VLS_ctx.questionList),
}, ...__VLS_functionalComponentArgsRest(__VLS_220));
[questionColumns, questionList,];
var __VLS_192;
let __VLS_224;
aTabPane;
const __VLS_225 = __VLS_asFunctionalComponent1(__VLS_224, new __VLS_224({
    key: "compare",
    tab: "对比",
}));
const __VLS_226 = __VLS_225({
    key: "compare",
    tab: "对比",
}, ...__VLS_functionalComponentArgsRest(__VLS_225));
const { default: __VLS_229 } = __VLS_227.slots;
let __VLS_230;
aTable;
const __VLS_231 = __VLS_asFunctionalComponent1(__VLS_230, new __VLS_230({
    rowKey: "id",
    columns: (__VLS_ctx.compareColumns),
    dataSource: (__VLS_ctx.compareList),
}));
const __VLS_232 = __VLS_231({
    rowKey: "id",
    columns: (__VLS_ctx.compareColumns),
    dataSource: (__VLS_ctx.compareList),
}, ...__VLS_functionalComponentArgsRest(__VLS_231));
const { default: __VLS_235 } = __VLS_233.slots;
{
    const { bodyCell: __VLS_236 } = __VLS_233.slots;
    const [{ record, column }] = __VLS_vSlot(__VLS_236);
    if (column.key === 'operation') {
        let __VLS_237;
        aButton;
        const __VLS_238 = __VLS_asFunctionalComponent1(__VLS_237, new __VLS_237({
            ...{ 'onClick': {} },
            danger: true,
            size: "small",
        }));
        const __VLS_239 = __VLS_238({
            ...{ 'onClick': {} },
            danger: true,
            size: "small",
        }, ...__VLS_functionalComponentArgsRest(__VLS_238));
        let __VLS_242;
        const __VLS_243 = ({ click: {} },
            { onClick: (...[$event]) => {
                    if (!(column.key === 'operation'))
                        return;
                    __VLS_ctx.deleteCompare(record.id);
                    [compareColumns, compareList, deleteCompare,];
                } });
        const { default: __VLS_244 } = __VLS_240.slots;
        [];
        var __VLS_240;
        var __VLS_241;
    }
    [];
}
[];
var __VLS_233;
[];
var __VLS_227;
let __VLS_245;
aTabPane;
const __VLS_246 = __VLS_asFunctionalComponent1(__VLS_245, new __VLS_245({
    key: "payment",
    tab: "支付",
}));
const __VLS_247 = __VLS_246({
    key: "payment",
    tab: "支付",
}, ...__VLS_functionalComponentArgsRest(__VLS_246));
const { default: __VLS_250 } = __VLS_248.slots;
let __VLS_251;
aTable;
const __VLS_252 = __VLS_asFunctionalComponent1(__VLS_251, new __VLS_251({
    rowKey: "id",
    columns: (__VLS_ctx.paymentColumns),
    dataSource: (__VLS_ctx.paymentList),
}));
const __VLS_253 = __VLS_252({
    rowKey: "id",
    columns: (__VLS_ctx.paymentColumns),
    dataSource: (__VLS_ctx.paymentList),
}, ...__VLS_functionalComponentArgsRest(__VLS_252));
const { default: __VLS_256 } = __VLS_254.slots;
{
    const { bodyCell: __VLS_257 } = __VLS_254.slots;
    const [{ record, column }] = __VLS_vSlot(__VLS_257);
    if (column.key === 'operation') {
        let __VLS_258;
        aButton;
        const __VLS_259 = __VLS_asFunctionalComponent1(__VLS_258, new __VLS_258({
            ...{ 'onClick': {} },
            size: "small",
            type: "primary",
            disabled: (record.status === '1'),
        }));
        const __VLS_260 = __VLS_259({
            ...{ 'onClick': {} },
            size: "small",
            type: "primary",
            disabled: (record.status === '1'),
        }, ...__VLS_functionalComponentArgsRest(__VLS_259));
        let __VLS_263;
        const __VLS_264 = ({ click: {} },
            { onClick: (...[$event]) => {
                    if (!(column.key === 'operation'))
                        return;
                    __VLS_ctx.pay(record.id);
                    [paymentColumns, paymentList, pay,];
                } });
        const { default: __VLS_265 } = __VLS_261.slots;
        [];
        var __VLS_261;
        var __VLS_262;
    }
    [];
}
[];
var __VLS_254;
[];
var __VLS_248;
let __VLS_266;
aTabPane;
const __VLS_267 = __VLS_asFunctionalComponent1(__VLS_266, new __VLS_266({
    key: "delivery",
    tab: "物流",
}));
const __VLS_268 = __VLS_267({
    key: "delivery",
    tab: "物流",
}, ...__VLS_functionalComponentArgsRest(__VLS_267));
const { default: __VLS_271 } = __VLS_269.slots;
let __VLS_272;
aTable;
const __VLS_273 = __VLS_asFunctionalComponent1(__VLS_272, new __VLS_272({
    rowKey: "id",
    columns: (__VLS_ctx.deliveryColumns),
    dataSource: (__VLS_ctx.deliveryList),
}));
const __VLS_274 = __VLS_273({
    rowKey: "id",
    columns: (__VLS_ctx.deliveryColumns),
    dataSource: (__VLS_ctx.deliveryList),
}, ...__VLS_functionalComponentArgsRest(__VLS_273));
const { default: __VLS_277 } = __VLS_275.slots;
{
    const { bodyCell: __VLS_278 } = __VLS_275.slots;
    const [{ record, column }] = __VLS_vSlot(__VLS_278);
    if (column.key === 'operation') {
        let __VLS_279;
        aButton;
        const __VLS_280 = __VLS_asFunctionalComponent1(__VLS_279, new __VLS_279({
            ...{ 'onClick': {} },
            size: "small",
            type: "primary",
            disabled: (record.status === '2'),
        }));
        const __VLS_281 = __VLS_280({
            ...{ 'onClick': {} },
            size: "small",
            type: "primary",
            disabled: (record.status === '2'),
        }, ...__VLS_functionalComponentArgsRest(__VLS_280));
        let __VLS_284;
        const __VLS_285 = ({ click: {} },
            { onClick: (...[$event]) => {
                    if (!(column.key === 'operation'))
                        return;
                    __VLS_ctx.receiveDelivery(record.order);
                    [deliveryColumns, deliveryList, receiveDelivery,];
                } });
        const { default: __VLS_286 } = __VLS_282.slots;
        [];
        var __VLS_282;
        var __VLS_283;
    }
    [];
}
[];
var __VLS_275;
[];
var __VLS_269;
[];
var __VLS_8;
var __VLS_9;
const __VLS_287 = Footer;
const __VLS_288 = __VLS_asFunctionalComponent1(__VLS_287, new __VLS_287({}));
const __VLS_289 = __VLS_288({}, ...__VLS_functionalComponentArgsRest(__VLS_288));
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
//# sourceMappingURL=modules.vue.js.map