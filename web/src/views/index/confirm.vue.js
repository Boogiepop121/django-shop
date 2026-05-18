import { message } from "ant-design-vue";
import Header from '/@/views/index/components/header.vue';
import DeleteIcon from '/@/assets/images/delete-icon.svg';
import { createApi } from '/@/api/index/order';
import { listApi as listAddressListApi, createApi as createAddressApi } from '/@/api/index/address';
import { useUserStore } from "/@/store";
const router = useRouter();
const route = useRoute();
const userStore = useUserStore();
const pageData = reactive({
    id: undefined,
    title: undefined,
    cover: undefined,
    price: undefined,
    remark: undefined,
    count: 1,
    amount: undefined,
    receiverName: undefined,
    receiverPhone: undefined,
    receiverAddress: undefined
});
const modal = reactive({
    visile: false,
    editFlag: false,
    title: '',
    form: {
        name: undefined,
        mobile: undefined,
        desc: undefined,
        default: undefined
    },
    rules: {
        name: [{ required: true, message: '请输入', trigger: 'change' }],
    },
});
const myform = ref();
onMounted(() => {
    pageData.id = route.query.id;
    pageData.title = route.query.title;
    pageData.cover = route.query.cover;
    pageData.price = route.query.price;
    pageData.amount = pageData.price;
    listAddressData();
});
const handleAdd = () => {
    resetModal();
    modal.visile = true;
    modal.editFlag = false;
    modal.title = '新增';
    for (const key in modal.form) {
        modal.form[key] = undefined;
    }
};
const handleOk = () => {
    if (!userStore.user_id) {
        message.warn('请先登录');
        return;
    }
    myform.value?.validate()
        .then(() => {
        const formData = new FormData();
        formData.append('user', userStore.user_id);
        formData.append('default', modal.form.default ? 'true' : 'false');
        if (modal.form.name) {
            formData.append('name', modal.form.name);
        }
        if (modal.form.mobile) {
            formData.append('mobile', modal.form.mobile);
        }
        if (modal.form.desc) {
            formData.append('desc', modal.form.desc);
        }
        createAddressApi(formData).then(res => {
            console.log(res);
            hideModal();
            pageData.receiverName = modal.form.name;
            pageData.receiverAddress = modal.form.desc;
            pageData.receiverPhone = modal.form.mobile;
        }).catch(err => {
            message.error(err.msg || '新建失败');
        });
    })
        .catch((err) => {
        console.log(err);
        console.log('不能为空');
    });
};
const handleCancel = () => {
    hideModal();
};
const resetModal = () => {
    myform.value?.resetFields();
};
const hideModal = () => {
    modal.visile = false;
};
const onCountChange = (value) => {
    pageData.amount = pageData.price * value;
};
const listAddressData = () => {
    let userId = userStore.user_id;
    listAddressListApi({ userId: userId }).then(res => {
        if (res.data.length > 0) {
            pageData.receiverName = res.data[0].name;
            pageData.receiverPhone = res.data[0].mobile;
            pageData.receiverAddress = res.data[0].desc;
            res.data.forEach(item => {
                if (item.default) {
                    pageData.receiverName = item.name;
                    pageData.receiverPhone = item.mobile;
                    pageData.receiverAddress = item.desc;
                }
            });
        }
    }).catch(err => {
        console.log(err);
    });
};
const handleBack = () => {
    router.back();
    console.log('back...');
};
const handleJiesuan = () => {
    const formData = new FormData();
    let userId = userStore.user_id;
    if (!userId) {
        message.warn('请先登录！');
        return;
    }
    if (!pageData.receiverName) {
        message.warn('请选择地址！');
        return;
    }
    formData.append('user', userId);
    formData.append('thing', pageData.id);
    formData.append('count', pageData.count);
    if (pageData.remark) {
        formData.append('remark', pageData.remark);
    }
    formData.append('receiver_name', pageData.receiverName);
    formData.append('receiver_phone', pageData.receiverPhone);
    formData.append('receiver_address', pageData.receiverAddress);
    console.log(formData);
    createApi(formData).then(res => {
        message.success('请支付订单');
        router.push({ 'name': 'pay', query: { 'amount': pageData.amount } });
    }).catch(err => {
        message.error(err.msg || '失败');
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
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
const __VLS_0 = Header;
const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new __VLS_0({}));
const __VLS_2 = __VLS_1({}, ...__VLS_functionalComponentArgsRest(__VLS_1));
__VLS_asFunctionalElement1(__VLS_intrinsics.section, __VLS_intrinsics.section)({
    ...{ class: "cart-page flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "left-flex" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "title flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "cart-list-view" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "list-th flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "line-1" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "line-2" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "line-5" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "line-6" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "list" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "items flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "book flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.img)({
    src: (__VLS_ctx.pageData.cover),
});
__VLS_asFunctionalElement1(__VLS_intrinsics.h2, __VLS_intrinsics.h2)({});
(__VLS_ctx.pageData.title);
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "pay" },
});
;
(__VLS_ctx.pageData.price);
let __VLS_5;
aInputNumber;
const __VLS_6 = __VLS_asFunctionalComponent1(__VLS_5, new __VLS_5({
    ...{ 'onChange': {} },
    value: (__VLS_ctx.pageData.count),
    min: (1),
    max: (10),
}));
const __VLS_7 = __VLS_6({
    ...{ 'onChange': {} },
    value: (__VLS_ctx.pageData.count),
    min: (1),
    max: (10),
}, ...__VLS_functionalComponentArgsRest(__VLS_6));
let __VLS_10;
const __VLS_11 = ({ change: {} },
    { onChange: (__VLS_ctx.onCountChange) });
var __VLS_8;
var __VLS_9;
__VLS_asFunctionalElement1(__VLS_intrinsics.img)({
    src: (__VLS_ctx.DeleteIcon),
    ...{ class: "delete" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "title flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.textarea, __VLS_intrinsics.textarea)({
    value: (__VLS_ctx.pageData.remark),
    placeholder: "输入备注信息，100字以内",
    ...{ class: "remark" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "right-flex" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "title flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "address-view" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "info" },
    ...{ style: {} },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "name" },
});
;
(__VLS_ctx.pageData.receiverName);
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "tel" },
});
;
(__VLS_ctx.pageData.receiverPhone);
if (__VLS_ctx.pageData.receiverAddress) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "address" },
    });
    ;
    (__VLS_ctx.pageData.receiverAddress);
}
else {
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "info" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ onClick: (__VLS_ctx.handleAdd) },
        ...{ class: "info-blue" },
    });
    ;
}
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "title flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "click-txt" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "price-view" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "price-item flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "item-name" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "price-txt" },
});
;
(__VLS_ctx.pageData.amount);
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "price-item flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "item-name" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "price-txt" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "price-item flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "item-name" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "price-txt" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "total-price-view flex-view" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "price" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "font-big" },
});
;
(__VLS_ctx.pageData.amount);
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "btns-view" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.handleBack();
            [pageData, pageData, pageData, pageData, pageData, pageData, pageData, pageData, pageData, pageData, pageData, onCountChange, DeleteIcon, handleAdd, handleBack,];
        } },
    ...{ class: "btn buy" },
});
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.handleJiesuan();
            [handleJiesuan,];
        } },
    ...{ class: "btn pay jiesuan" },
});
;
;
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
let __VLS_12;
aModal;
const __VLS_13 = __VLS_asFunctionalComponent1(__VLS_12, new __VLS_12({
    ...{ 'onCancel': {} },
    ...{ 'onOk': {} },
    visible: (__VLS_ctx.modal.visile),
    forceRender: (true),
    title: (__VLS_ctx.modal.title),
    okText: "确认",
    cancelText: "取消",
}));
const __VLS_14 = __VLS_13({
    ...{ 'onCancel': {} },
    ...{ 'onOk': {} },
    visible: (__VLS_ctx.modal.visile),
    forceRender: (true),
    title: (__VLS_ctx.modal.title),
    okText: "确认",
    cancelText: "取消",
}, ...__VLS_functionalComponentArgsRest(__VLS_13));
let __VLS_17;
const __VLS_18 = ({ cancel: {} },
    { onCancel: (__VLS_ctx.handleCancel) });
const __VLS_19 = ({ ok: {} },
    { onOk: (__VLS_ctx.handleOk) });
const { default: __VLS_20 } = __VLS_15.slots;
let __VLS_21;
aForm;
const __VLS_22 = __VLS_asFunctionalComponent1(__VLS_21, new __VLS_21({
    ref: "myform",
    labelCol: ({ style: { width: '80px' } }),
    model: (__VLS_ctx.modal.form),
    rules: (__VLS_ctx.modal.rules),
}));
const __VLS_23 = __VLS_22({
    ref: "myform",
    labelCol: ({ style: { width: '80px' } }),
    model: (__VLS_ctx.modal.form),
    rules: (__VLS_ctx.modal.rules),
}, ...__VLS_functionalComponentArgsRest(__VLS_22));
var __VLS_26;
const { default: __VLS_28 } = __VLS_24.slots;
let __VLS_29;
aRow;
const __VLS_30 = __VLS_asFunctionalComponent1(__VLS_29, new __VLS_29({
    gutter: (24),
}));
const __VLS_31 = __VLS_30({
    gutter: (24),
}, ...__VLS_functionalComponentArgsRest(__VLS_30));
const { default: __VLS_34 } = __VLS_32.slots;
let __VLS_35;
aCol;
const __VLS_36 = __VLS_asFunctionalComponent1(__VLS_35, new __VLS_35({
    span: "24",
}));
const __VLS_37 = __VLS_36({
    span: "24",
}, ...__VLS_functionalComponentArgsRest(__VLS_36));
const { default: __VLS_40 } = __VLS_38.slots;
let __VLS_41;
aFormItem;
const __VLS_42 = __VLS_asFunctionalComponent1(__VLS_41, new __VLS_41({
    label: "姓名",
    name: "name",
}));
const __VLS_43 = __VLS_42({
    label: "姓名",
    name: "name",
}, ...__VLS_functionalComponentArgsRest(__VLS_42));
const { default: __VLS_46 } = __VLS_44.slots;
let __VLS_47;
aInput;
const __VLS_48 = __VLS_asFunctionalComponent1(__VLS_47, new __VLS_47({
    placeholder: "请输入",
    value: (__VLS_ctx.modal.form.name),
}));
const __VLS_49 = __VLS_48({
    placeholder: "请输入",
    value: (__VLS_ctx.modal.form.name),
}, ...__VLS_functionalComponentArgsRest(__VLS_48));
[modal, modal, modal, modal, modal, handleCancel, handleOk,];
var __VLS_44;
[];
var __VLS_38;
[];
var __VLS_32;
let __VLS_52;
aRow;
const __VLS_53 = __VLS_asFunctionalComponent1(__VLS_52, new __VLS_52({
    gutter: (24),
}));
const __VLS_54 = __VLS_53({
    gutter: (24),
}, ...__VLS_functionalComponentArgsRest(__VLS_53));
const { default: __VLS_57 } = __VLS_55.slots;
let __VLS_58;
aCol;
const __VLS_59 = __VLS_asFunctionalComponent1(__VLS_58, new __VLS_58({
    span: "24",
}));
const __VLS_60 = __VLS_59({
    span: "24",
}, ...__VLS_functionalComponentArgsRest(__VLS_59));
const { default: __VLS_63 } = __VLS_61.slots;
let __VLS_64;
aFormItem;
const __VLS_65 = __VLS_asFunctionalComponent1(__VLS_64, new __VLS_64({
    label: "电话号码",
    name: "mobile",
}));
const __VLS_66 = __VLS_65({
    label: "电话号码",
    name: "mobile",
}, ...__VLS_functionalComponentArgsRest(__VLS_65));
const { default: __VLS_69 } = __VLS_67.slots;
let __VLS_70;
aInput;
const __VLS_71 = __VLS_asFunctionalComponent1(__VLS_70, new __VLS_70({
    placeholder: "请输入",
    value: (__VLS_ctx.modal.form.mobile),
}));
const __VLS_72 = __VLS_71({
    placeholder: "请输入",
    value: (__VLS_ctx.modal.form.mobile),
}, ...__VLS_functionalComponentArgsRest(__VLS_71));
[modal,];
var __VLS_67;
[];
var __VLS_61;
[];
var __VLS_55;
let __VLS_75;
aRow;
const __VLS_76 = __VLS_asFunctionalComponent1(__VLS_75, new __VLS_75({
    gutter: (24),
}));
const __VLS_77 = __VLS_76({
    gutter: (24),
}, ...__VLS_functionalComponentArgsRest(__VLS_76));
const { default: __VLS_80 } = __VLS_78.slots;
let __VLS_81;
aCol;
const __VLS_82 = __VLS_asFunctionalComponent1(__VLS_81, new __VLS_81({
    span: "24",
}));
const __VLS_83 = __VLS_82({
    span: "24",
}, ...__VLS_functionalComponentArgsRest(__VLS_82));
const { default: __VLS_86 } = __VLS_84.slots;
let __VLS_87;
aFormItem;
const __VLS_88 = __VLS_asFunctionalComponent1(__VLS_87, new __VLS_87({
    label: "送货地址",
    name: "desc",
}));
const __VLS_89 = __VLS_88({
    label: "送货地址",
    name: "desc",
}, ...__VLS_functionalComponentArgsRest(__VLS_88));
const { default: __VLS_92 } = __VLS_90.slots;
let __VLS_93;
aInput;
const __VLS_94 = __VLS_asFunctionalComponent1(__VLS_93, new __VLS_93({
    placeholder: "请输入",
    value: (__VLS_ctx.modal.form.desc),
}));
const __VLS_95 = __VLS_94({
    placeholder: "请输入",
    value: (__VLS_ctx.modal.form.desc),
}, ...__VLS_functionalComponentArgsRest(__VLS_94));
[modal,];
var __VLS_90;
[];
var __VLS_84;
[];
var __VLS_78;
let __VLS_98;
aRow;
const __VLS_99 = __VLS_asFunctionalComponent1(__VLS_98, new __VLS_98({
    gutter: (24),
}));
const __VLS_100 = __VLS_99({
    gutter: (24),
}, ...__VLS_functionalComponentArgsRest(__VLS_99));
const { default: __VLS_103 } = __VLS_101.slots;
let __VLS_104;
aCol;
const __VLS_105 = __VLS_asFunctionalComponent1(__VLS_104, new __VLS_104({
    span: "24",
}));
const __VLS_106 = __VLS_105({
    span: "24",
}, ...__VLS_functionalComponentArgsRest(__VLS_105));
const { default: __VLS_109 } = __VLS_107.slots;
let __VLS_110;
aFormItem;
const __VLS_111 = __VLS_asFunctionalComponent1(__VLS_110, new __VLS_110({
    label: "默认地址",
}));
const __VLS_112 = __VLS_111({
    label: "默认地址",
}, ...__VLS_functionalComponentArgsRest(__VLS_111));
const { default: __VLS_115 } = __VLS_113.slots;
let __VLS_116;
aSwitch;
const __VLS_117 = __VLS_asFunctionalComponent1(__VLS_116, new __VLS_116({
    checked: (__VLS_ctx.modal.form.default),
}));
const __VLS_118 = __VLS_117({
    checked: (__VLS_ctx.modal.form.default),
}, ...__VLS_functionalComponentArgsRest(__VLS_117));
[modal,];
var __VLS_113;
[];
var __VLS_107;
[];
var __VLS_101;
[];
var __VLS_24;
[];
var __VLS_15;
var __VLS_16;
var __VLS_27 = __VLS_26;
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
//# sourceMappingURL=confirm.vue.js.map