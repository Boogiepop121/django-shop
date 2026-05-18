import { listApi, deleteApi } from '/@/api/index/address';
import { createApi, updateApi } from "/@/api/index/address";
import { useUserStore } from "/@/store";
import AddressIcon from '/@/assets/images/address-right-icon.svg';
const userStore = useUserStore();
const pageData = reactive({
    addressData: []
});
const loading = ref(false);
const modal = reactive({
    visile: false,
    editFlag: false,
    title: '',
    form: {
        id: undefined,
        name: undefined,
        mobile: undefined,
        desc: undefined,
        default: false
    },
    rules: {
        link: [{ required: true, message: '请输入', trigger: 'change' }],
    },
});
const myform = ref();
onMounted(() => {
    listAddressData();
});
const listAddressData = () => {
    loading.value = true;
    let userId = userStore.user_id;
    listApi({ userId: userId }).then(res => {
        pageData.addressData = res.data;
        loading.value = false;
    }).catch(err => {
        console.log(err);
        loading.value = false;
    });
};
const handleDelete = (item) => {
    deleteApi({ ids: item.id }).then(res => {
        listAddressData();
    }).catch(err => {
        console.log(err);
    });
};
const handleAdd = () => {
    resetModal();
    modal.visile = true;
    modal.editFlag = false;
    modal.title = '新增';
    for (const key in modal.form) {
        modal.form[key] = undefined;
    }
    modal.form.image = undefined;
};
const handleEdit = (record) => {
    resetModal();
    modal.visile = true;
    modal.editFlag = true;
    modal.title = '编辑';
    for (const key in modal.form) {
        modal.form[key] = undefined;
    }
    for (const key in record) {
        modal.form[key] = record[key];
    }
    modal.form.image = undefined;
};
const handleOk = () => {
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
        if (modal.editFlag) {
            updateApi({
                id: modal.form.id
            }, formData)
                .then((res) => {
                hideModal();
                listAddressData();
            })
                .catch((err) => {
                console.log(err);
            });
        }
        else {
            createApi(formData)
                .then((res) => {
                hideModal();
                listAddressData();
            })
                .catch((err) => {
                console.log(err);
            });
        }
    })
        .catch((err) => {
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
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ onClick: (__VLS_ctx.handleAdd) },
    ...{ class: "add-new-btn" },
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
for (const [item] of __VLS_vFor((__VLS_ctx.pageData.addressData))) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "address-item flex-view" },
    });
    ;
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "infos" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "name-box" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "name" },
    });
    ;
    (item.name);
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "tel" },
    });
    ;
    (item.mobile);
    __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
        ...{ class: "address-box" },
    });
    ;
    (item.desc);
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "do-box" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "btns" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ onClick: (...[$event]) => {
                __VLS_ctx.handleEdit(item);
                [handleAdd, loading, pageData, handleEdit,];
            } },
        ...{ class: "edit" },
    });
    ;
    let __VLS_6;
    aPopconfirm;
    const __VLS_7 = __VLS_asFunctionalComponent1(__VLS_6, new __VLS_6({
        ...{ 'onConfirm': {} },
        title: "确定删除？",
        okText: "是",
        cancelText: "否",
    }));
    const __VLS_8 = __VLS_7({
        ...{ 'onConfirm': {} },
        title: "确定删除？",
        okText: "是",
        cancelText: "否",
    }, ...__VLS_functionalComponentArgsRest(__VLS_7));
    let __VLS_11;
    const __VLS_12 = ({ confirm: {} },
        { onConfirm: (...[$event]) => {
                __VLS_ctx.handleDelete(item);
                [handleDelete,];
            } });
    const { default: __VLS_13 } = __VLS_9.slots;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "delete" },
    });
    ;
    [];
    var __VLS_9;
    var __VLS_10;
    if (item.default) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "default-box" },
        });
        ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.img)({
            src: (__VLS_ctx.AddressIcon),
        });
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    }
    [AddressIcon,];
}
if (!__VLS_ctx.pageData.addressData || __VLS_ctx.pageData.addressData.length <= 0) {
    let __VLS_14;
    aEmpty;
    const __VLS_15 = __VLS_asFunctionalComponent1(__VLS_14, new __VLS_14({
        ...{ style: {} },
    }));
    const __VLS_16 = __VLS_15({
        ...{ style: {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_15));
}
[pageData, pageData,];
var __VLS_3;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
let __VLS_19;
aModal;
const __VLS_20 = __VLS_asFunctionalComponent1(__VLS_19, new __VLS_19({
    ...{ 'onCancel': {} },
    ...{ 'onOk': {} },
    visible: (__VLS_ctx.modal.visile),
    forceRender: (true),
    title: (__VLS_ctx.modal.title),
    okText: "确认",
    cancelText: "取消",
}));
const __VLS_21 = __VLS_20({
    ...{ 'onCancel': {} },
    ...{ 'onOk': {} },
    visible: (__VLS_ctx.modal.visile),
    forceRender: (true),
    title: (__VLS_ctx.modal.title),
    okText: "确认",
    cancelText: "取消",
}, ...__VLS_functionalComponentArgsRest(__VLS_20));
let __VLS_24;
const __VLS_25 = ({ cancel: {} },
    { onCancel: (__VLS_ctx.handleCancel) });
const __VLS_26 = ({ ok: {} },
    { onOk: (__VLS_ctx.handleOk) });
const { default: __VLS_27 } = __VLS_22.slots;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
let __VLS_28;
aForm;
const __VLS_29 = __VLS_asFunctionalComponent1(__VLS_28, new __VLS_28({
    ref: "myform",
    labelCol: ({ style: { width: '80px' } }),
    model: (__VLS_ctx.modal.form),
    rules: (__VLS_ctx.modal.rules),
}));
const __VLS_30 = __VLS_29({
    ref: "myform",
    labelCol: ({ style: { width: '80px' } }),
    model: (__VLS_ctx.modal.form),
    rules: (__VLS_ctx.modal.rules),
}, ...__VLS_functionalComponentArgsRest(__VLS_29));
var __VLS_33;
const { default: __VLS_35 } = __VLS_31.slots;
let __VLS_36;
aRow;
const __VLS_37 = __VLS_asFunctionalComponent1(__VLS_36, new __VLS_36({
    gutter: (24),
}));
const __VLS_38 = __VLS_37({
    gutter: (24),
}, ...__VLS_functionalComponentArgsRest(__VLS_37));
const { default: __VLS_41 } = __VLS_39.slots;
let __VLS_42;
aCol;
const __VLS_43 = __VLS_asFunctionalComponent1(__VLS_42, new __VLS_42({
    span: "24",
}));
const __VLS_44 = __VLS_43({
    span: "24",
}, ...__VLS_functionalComponentArgsRest(__VLS_43));
const { default: __VLS_47 } = __VLS_45.slots;
let __VLS_48;
aFormItem;
const __VLS_49 = __VLS_asFunctionalComponent1(__VLS_48, new __VLS_48({
    label: "姓名",
    name: "name",
}));
const __VLS_50 = __VLS_49({
    label: "姓名",
    name: "name",
}, ...__VLS_functionalComponentArgsRest(__VLS_49));
const { default: __VLS_53 } = __VLS_51.slots;
let __VLS_54;
aInput;
const __VLS_55 = __VLS_asFunctionalComponent1(__VLS_54, new __VLS_54({
    placeholder: "请输入",
    value: (__VLS_ctx.modal.form.name),
}));
const __VLS_56 = __VLS_55({
    placeholder: "请输入",
    value: (__VLS_ctx.modal.form.name),
}, ...__VLS_functionalComponentArgsRest(__VLS_55));
[modal, modal, modal, modal, modal, handleCancel, handleOk,];
var __VLS_51;
[];
var __VLS_45;
[];
var __VLS_39;
let __VLS_59;
aRow;
const __VLS_60 = __VLS_asFunctionalComponent1(__VLS_59, new __VLS_59({
    gutter: (24),
}));
const __VLS_61 = __VLS_60({
    gutter: (24),
}, ...__VLS_functionalComponentArgsRest(__VLS_60));
const { default: __VLS_64 } = __VLS_62.slots;
let __VLS_65;
aCol;
const __VLS_66 = __VLS_asFunctionalComponent1(__VLS_65, new __VLS_65({
    span: "24",
}));
const __VLS_67 = __VLS_66({
    span: "24",
}, ...__VLS_functionalComponentArgsRest(__VLS_66));
const { default: __VLS_70 } = __VLS_68.slots;
let __VLS_71;
aFormItem;
const __VLS_72 = __VLS_asFunctionalComponent1(__VLS_71, new __VLS_71({
    label: "电话号码",
    name: "mobile",
}));
const __VLS_73 = __VLS_72({
    label: "电话号码",
    name: "mobile",
}, ...__VLS_functionalComponentArgsRest(__VLS_72));
const { default: __VLS_76 } = __VLS_74.slots;
let __VLS_77;
aInput;
const __VLS_78 = __VLS_asFunctionalComponent1(__VLS_77, new __VLS_77({
    placeholder: "请输入",
    value: (__VLS_ctx.modal.form.mobile),
}));
const __VLS_79 = __VLS_78({
    placeholder: "请输入",
    value: (__VLS_ctx.modal.form.mobile),
}, ...__VLS_functionalComponentArgsRest(__VLS_78));
[modal,];
var __VLS_74;
[];
var __VLS_68;
[];
var __VLS_62;
let __VLS_82;
aRow;
const __VLS_83 = __VLS_asFunctionalComponent1(__VLS_82, new __VLS_82({
    gutter: (24),
}));
const __VLS_84 = __VLS_83({
    gutter: (24),
}, ...__VLS_functionalComponentArgsRest(__VLS_83));
const { default: __VLS_87 } = __VLS_85.slots;
let __VLS_88;
aCol;
const __VLS_89 = __VLS_asFunctionalComponent1(__VLS_88, new __VLS_88({
    span: "24",
}));
const __VLS_90 = __VLS_89({
    span: "24",
}, ...__VLS_functionalComponentArgsRest(__VLS_89));
const { default: __VLS_93 } = __VLS_91.slots;
let __VLS_94;
aFormItem;
const __VLS_95 = __VLS_asFunctionalComponent1(__VLS_94, new __VLS_94({
    label: "送货地址",
    name: "desc",
}));
const __VLS_96 = __VLS_95({
    label: "送货地址",
    name: "desc",
}, ...__VLS_functionalComponentArgsRest(__VLS_95));
const { default: __VLS_99 } = __VLS_97.slots;
let __VLS_100;
aInput;
const __VLS_101 = __VLS_asFunctionalComponent1(__VLS_100, new __VLS_100({
    placeholder: "请输入",
    value: (__VLS_ctx.modal.form.desc),
}));
const __VLS_102 = __VLS_101({
    placeholder: "请输入",
    value: (__VLS_ctx.modal.form.desc),
}, ...__VLS_functionalComponentArgsRest(__VLS_101));
[modal,];
var __VLS_97;
[];
var __VLS_91;
[];
var __VLS_85;
let __VLS_105;
aRow;
const __VLS_106 = __VLS_asFunctionalComponent1(__VLS_105, new __VLS_105({
    gutter: (24),
}));
const __VLS_107 = __VLS_106({
    gutter: (24),
}, ...__VLS_functionalComponentArgsRest(__VLS_106));
const { default: __VLS_110 } = __VLS_108.slots;
let __VLS_111;
aCol;
const __VLS_112 = __VLS_asFunctionalComponent1(__VLS_111, new __VLS_111({
    span: "24",
}));
const __VLS_113 = __VLS_112({
    span: "24",
}, ...__VLS_functionalComponentArgsRest(__VLS_112));
const { default: __VLS_116 } = __VLS_114.slots;
let __VLS_117;
aFormItem;
const __VLS_118 = __VLS_asFunctionalComponent1(__VLS_117, new __VLS_117({
    label: "默认地址",
}));
const __VLS_119 = __VLS_118({
    label: "默认地址",
}, ...__VLS_functionalComponentArgsRest(__VLS_118));
const { default: __VLS_122 } = __VLS_120.slots;
let __VLS_123;
aSwitch;
const __VLS_124 = __VLS_asFunctionalComponent1(__VLS_123, new __VLS_123({
    checked: (__VLS_ctx.modal.form.default),
}));
const __VLS_125 = __VLS_124({
    checked: (__VLS_ctx.modal.form.default),
}, ...__VLS_functionalComponentArgsRest(__VLS_124));
[modal,];
var __VLS_120;
[];
var __VLS_114;
[];
var __VLS_108;
[];
var __VLS_31;
[];
var __VLS_22;
var __VLS_23;
var __VLS_34 = __VLS_33;
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
//# sourceMappingURL=address-view.vue.js.map