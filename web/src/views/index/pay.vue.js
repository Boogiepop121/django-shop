import Header from '/@/views/index/components/header.vue';
import { message } from "ant-design-vue";
import WxPayIcon from '/@/assets/images/wx-pay-icon.svg';
import AliPayIcon from '/@/assets/images/ali-pay-icon.svg';
import { useUserStore } from "/@/store";
const router = useRouter();
const route = useRoute();
const userStore = useUserStore();
let ddlTime = ref();
let amount = ref();
onMounted(() => {
    amount.value = route.query.amount;
    ddlTime.value = formatDate(new Date().getTime(), 'YY-MM-DD hh:mm:ss');
});
const handlePay = () => {
    router.push({ name: 'orderView' });
};
const formatDate = (time, format = 'YY-MM-DD hh:mm:ss') => {
    const date = new Date(time);
    const year = date.getFullYear(), month = date.getMonth() + 1, day = date.getDate() + 1, hour = date.getHours(), min = date.getMinutes(), sec = date.getSeconds();
    const preArr = Array.apply(null, Array(10)).map(function (elem, index) {
        return '0' + index;
    });
    const newTime = format.replace(/YY/g, year)
        .replace(/MM/g, preArr[month] || month)
        .replace(/DD/g, preArr[day] || day)
        .replace(/hh/g, preArr[hour] || hour)
        .replace(/mm/g, preArr[min] || min)
        .replace(/ss/g, preArr[sec] || sec);
    return newTime;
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
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
const __VLS_0 = Header;
const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new __VLS_0({}));
const __VLS_2 = __VLS_1({}, ...__VLS_functionalComponentArgsRest(__VLS_1));
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "pay-content" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "title" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "pay-choose-view" },
    ...{ style: {} },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.handlePay();
            [handlePay,];
        } },
    ...{ class: "pay-btn pay-btn-active" },
});
;
;
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
//# sourceMappingURL=pay.vue.js.map