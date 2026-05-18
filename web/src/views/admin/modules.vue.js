import { computed, onMounted, reactive, ref } from 'vue';
import { message } from 'ant-design-vue';
import { actionApi, createApi, deleteApi, listApi, updateApi } from '/@/api/admin/module';
const modules = [
    { key: 'payment', title: '支付管理', list: '/myapp/admin/payment/list', create: '/myapp/admin/payment/create', update: '/myapp/admin/payment/update', delete: '/myapp/admin/payment/delete', fields: ['payment_number', 'order', 'user', 'method', 'amount', 'status'] },
    { key: 'delivery', title: '物流管理', list: '/myapp/admin/delivery/list', create: '/myapp/admin/delivery/create', update: '/myapp/admin/delivery/update', delete: '/myapp/admin/delivery/delete', fields: ['order', 'company', 'tracking_no', 'status', 'remark'] },
    { key: 'coupon', title: '优惠券', list: '/myapp/admin/coupon/list', create: '/myapp/admin/coupon/create', update: '/myapp/admin/coupon/update', delete: '/myapp/admin/coupon/delete', fields: ['title', 'coupon_type', 'threshold_amount', 'discount_amount', 'total_count', 'start_time', 'end_time', 'status'] },
    { key: 'scoreProduct', title: '积分商品', list: '/myapp/admin/score/product/list', create: '/myapp/admin/score/product/create', update: '/myapp/admin/score/product/update', delete: '/myapp/admin/score/product/delete', fields: ['title', 'score', 'stock', 'description', 'status'] },
    { key: 'seckill', title: '秒杀活动', list: '/myapp/admin/seckill/list', create: '/myapp/admin/seckill/create', update: '/myapp/admin/seckill/update', delete: '/myapp/admin/seckill/delete', fields: ['title', 'thing', 'seckill_price', 'stock', 'limit_count', 'start_time', 'end_time', 'status'] },
    { key: 'groupbuy', title: '拼团活动', list: '/myapp/admin/groupbuy/list', create: '/myapp/admin/groupbuy/create', update: '/myapp/admin/groupbuy/update', delete: '/myapp/admin/groupbuy/delete', fields: ['title', 'thing', 'group_price', 'people_count', 'valid_hours', 'status'] },
    { key: 'refund', title: '售后退款', list: '/myapp/admin/refund/list', create: '/myapp/admin/refund/create', update: '/myapp/admin/refund/update', delete: '/myapp/admin/refund/delete', fields: ['order', 'user', 'refund_type', 'reason', 'amount', 'status', 'admin_remark'] },
    { key: 'qaQuestion', title: '商品问答', list: '/myapp/admin/qa/question/list', create: '/myapp/admin/qa/question/create', update: '/myapp/admin/qa/question/update', delete: '/myapp/admin/qa/question/delete', fields: ['user', 'thing', 'content', 'status'] },
    { key: 'stock', title: '库存流水', list: '/myapp/admin/stock/list', create: '/myapp/admin/stock/adjust', update: '/myapp/admin/stock/adjust', delete: '', fields: ['thing', 'action', 'quantity', 'operator', 'remark'] },
    { key: 'role', title: '角色管理', list: '/myapp/admin/permission/role/list', create: '/myapp/admin/permission/role/create', update: '/myapp/admin/permission/role/update', delete: '/myapp/admin/permission/role/delete', fields: ['name', 'code', 'description'] },
    { key: 'permission', title: '权限管理', list: '/myapp/admin/permission/list', create: '/myapp/admin/permission/create', update: '/myapp/admin/permission/update', delete: '/myapp/admin/permission/delete', fields: ['name', 'code', 'permission_type', 'path', 'parent'] },
    { key: 'message', title: '站内消息', list: '/myapp/admin/message/list', create: '/myapp/admin/message/create', update: '/myapp/admin/message/update', delete: '/myapp/admin/message/delete', fields: ['user', 'title', 'content', 'message_type', 'is_read'] },
];
const activeKey = ref('payment');
const dataList = ref([]);
const loading = ref(false);
const modalVisible = ref(false);
const modalTitle = ref('');
const editing = ref(null);
const form = reactive({});
const current = computed(() => modules.find(i => i.key === activeKey.value));
const currentFields = computed(() => current.value?.fields || []);
const columns = computed(() => {
    const sample = dataList.value[0] || {};
    const keys = Object.keys(sample).filter(k => !['cover', 'image', 'proof'].includes(k)).slice(0, 9);
    return [...keys.map(k => ({ title: k, dataIndex: k, key: k, ellipsis: true })), { title: '操作', key: 'operation', fixed: 'right', width: 220 }];
});
const loadData = () => {
    loading.value = true;
    listApi(current.value.list)
        .then(r => {
        dataList.value = r.data || [];
        loading.value = false;
    })
        .catch(e => {
        loading.value = false;
        message.error(e.msg || '加载失败');
    });
};
const resetForm = () => {
    Object.keys(form).forEach(k => delete form[k]);
    currentFields.value.forEach((k) => {
        form[k] = '';
    });
};
const openCreate = (item) => {
    activeKey.value = item.key;
    editing.value = null;
    resetForm();
    modalTitle.value = '新增' + item.title;
    modalVisible.value = true;
};
const openEdit = (item, record) => {
    activeKey.value = item.key;
    editing.value = record;
    resetForm();
    currentFields.value.forEach((k) => {
        form[k] = record[k];
    });
    modalTitle.value = '编辑' + item.title;
    modalVisible.value = true;
};
const submitForm = () => {
    const api = current.value;
    if (api.key === 'stock') {
        actionApi('/myapp/admin/stock/adjust', {}, form).then(() => {
            message.success('操作成功');
            modalVisible.value = false;
            loadData();
        });
        return;
    }
    const req = editing.value ? updateApi(api.update, { id: editing.value.id }, form) : createApi(api.create, form);
    req.then(() => {
        message.success('保存成功');
        modalVisible.value = false;
        loadData();
    }).catch(e => message.error(e.msg || '保存失败'));
};
const remove = (item, record) => {
    if (!item.delete) {
        message.warn('该模块不支持删除');
        return;
    }
    deleteApi(item.delete, { ids: record.id }).then(() => {
        message.success('删除成功');
        loadData();
    });
};
const ship = (record) => {
    actionApi('/myapp/admin/delivery/ship', {}, record).then(() => {
        message.success('发货成功');
        loadData();
    });
};
const audit = (record, status) => {
    actionApi('/myapp/admin/refund/audit', { id: record.id }, { status }).then(() => {
        message.success('审核成功');
        loadData();
    });
};
onMounted(loadData);
const __VLS_ctx = {
    ...{},
    ...{},
};
let __VLS_components;
let __VLS_intrinsics;
let __VLS_directives;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "page-view" },
});
;
let __VLS_0;
aTabs;
const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new __VLS_0({
    ...{ 'onChange': {} },
    activeKey: (__VLS_ctx.activeKey),
}));
const __VLS_2 = __VLS_1({
    ...{ 'onChange': {} },
    activeKey: (__VLS_ctx.activeKey),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
let __VLS_5;
const __VLS_6 = ({ change: {} },
    { onChange: (__VLS_ctx.loadData) });
const { default: __VLS_7 } = __VLS_3.slots;
for (const [item] of __VLS_vFor((__VLS_ctx.modules))) {
    let __VLS_8;
    aTabPane;
    const __VLS_9 = __VLS_asFunctionalComponent1(__VLS_8, new __VLS_8({
        key: (item.key),
        tab: (item.title),
    }));
    const __VLS_10 = __VLS_9({
        key: (item.key),
        tab: (item.title),
    }, ...__VLS_functionalComponentArgsRest(__VLS_9));
    const { default: __VLS_13 } = __VLS_11.slots;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "table-operations" },
    });
    ;
    let __VLS_14;
    aSpace;
    const __VLS_15 = __VLS_asFunctionalComponent1(__VLS_14, new __VLS_14({}));
    const __VLS_16 = __VLS_15({}, ...__VLS_functionalComponentArgsRest(__VLS_15));
    const { default: __VLS_19 } = __VLS_17.slots;
    let __VLS_20;
    aButton;
    const __VLS_21 = __VLS_asFunctionalComponent1(__VLS_20, new __VLS_20({
        ...{ 'onClick': {} },
        type: "primary",
    }));
    const __VLS_22 = __VLS_21({
        ...{ 'onClick': {} },
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_21));
    let __VLS_25;
    const __VLS_26 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.openCreate(item);
                [activeKey, loadData, modules, openCreate,];
            } });
    const { default: __VLS_27 } = __VLS_23.slots;
    [];
    var __VLS_23;
    var __VLS_24;
    let __VLS_28;
    aButton;
    const __VLS_29 = __VLS_asFunctionalComponent1(__VLS_28, new __VLS_28({
        ...{ 'onClick': {} },
    }));
    const __VLS_30 = __VLS_29({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_29));
    let __VLS_33;
    const __VLS_34 = ({ click: {} },
        { onClick: (__VLS_ctx.loadData) });
    const { default: __VLS_35 } = __VLS_31.slots;
    [loadData,];
    var __VLS_31;
    var __VLS_32;
    [];
    var __VLS_17;
    let __VLS_36;
    aTable;
    const __VLS_37 = __VLS_asFunctionalComponent1(__VLS_36, new __VLS_36({
        rowKey: "id",
        loading: (__VLS_ctx.loading),
        columns: (__VLS_ctx.columns),
        dataSource: (__VLS_ctx.dataList),
        scroll: ({ x: 'max-content' }),
    }));
    const __VLS_38 = __VLS_37({
        rowKey: "id",
        loading: (__VLS_ctx.loading),
        columns: (__VLS_ctx.columns),
        dataSource: (__VLS_ctx.dataList),
        scroll: ({ x: 'max-content' }),
    }, ...__VLS_functionalComponentArgsRest(__VLS_37));
    const { default: __VLS_41 } = __VLS_39.slots;
    {
        const { bodyCell: __VLS_42 } = __VLS_39.slots;
        const [{ record, column }] = __VLS_vSlot(__VLS_42);
        if (column.key === 'operation') {
            let __VLS_43;
            aSpace;
            const __VLS_44 = __VLS_asFunctionalComponent1(__VLS_43, new __VLS_43({}));
            const __VLS_45 = __VLS_44({}, ...__VLS_functionalComponentArgsRest(__VLS_44));
            const { default: __VLS_48 } = __VLS_46.slots;
            __VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
                ...{ onClick: (...[$event]) => {
                        if (!(column.key === 'operation'))
                            return;
                        __VLS_ctx.openEdit(item, record);
                        [loading, columns, dataList, openEdit,];
                    } },
            });
            let __VLS_49;
            aPopconfirm;
            const __VLS_50 = __VLS_asFunctionalComponent1(__VLS_49, new __VLS_49({
                ...{ 'onConfirm': {} },
                title: "确定删除?",
            }));
            const __VLS_51 = __VLS_50({
                ...{ 'onConfirm': {} },
                title: "确定删除?",
            }, ...__VLS_functionalComponentArgsRest(__VLS_50));
            let __VLS_54;
            const __VLS_55 = ({ confirm: {} },
                { onConfirm: (...[$event]) => {
                        if (!(column.key === 'operation'))
                            return;
                        __VLS_ctx.remove(item, record);
                        [remove,];
                    } });
            const { default: __VLS_56 } = __VLS_52.slots;
            __VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({});
            [];
            var __VLS_52;
            var __VLS_53;
            if (item.key === 'delivery') {
                __VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
                    ...{ onClick: (...[$event]) => {
                            if (!(column.key === 'operation'))
                                return;
                            if (!(item.key === 'delivery'))
                                return;
                            __VLS_ctx.ship(record);
                            [ship,];
                        } },
                });
            }
            if (item.key === 'refund') {
                __VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
                    ...{ onClick: (...[$event]) => {
                            if (!(column.key === 'operation'))
                                return;
                            if (!(item.key === 'refund'))
                                return;
                            __VLS_ctx.audit(record, '1');
                            [audit,];
                        } },
                });
            }
            if (item.key === 'refund') {
                __VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
                    ...{ onClick: (...[$event]) => {
                            if (!(column.key === 'operation'))
                                return;
                            if (!(item.key === 'refund'))
                                return;
                            __VLS_ctx.audit(record, '2');
                            [audit,];
                        } },
                });
            }
            [];
            var __VLS_46;
        }
        [];
    }
    [];
    var __VLS_39;
    [];
    var __VLS_11;
    [];
}
[];
var __VLS_3;
var __VLS_4;
let __VLS_57;
aModal;
const __VLS_58 = __VLS_asFunctionalComponent1(__VLS_57, new __VLS_57({
    ...{ 'onOk': {} },
    visible: (__VLS_ctx.modalVisible),
    title: (__VLS_ctx.modalTitle),
}));
const __VLS_59 = __VLS_58({
    ...{ 'onOk': {} },
    visible: (__VLS_ctx.modalVisible),
    title: (__VLS_ctx.modalTitle),
}, ...__VLS_functionalComponentArgsRest(__VLS_58));
let __VLS_62;
const __VLS_63 = ({ ok: {} },
    { onOk: (__VLS_ctx.submitForm) });
const { default: __VLS_64 } = __VLS_60.slots;
let __VLS_65;
aForm;
const __VLS_66 = __VLS_asFunctionalComponent1(__VLS_65, new __VLS_65({
    model: (__VLS_ctx.form),
    layout: "vertical",
}));
const __VLS_67 = __VLS_66({
    model: (__VLS_ctx.form),
    layout: "vertical",
}, ...__VLS_functionalComponentArgsRest(__VLS_66));
const { default: __VLS_70 } = __VLS_68.slots;
for (const [field] of __VLS_vFor((__VLS_ctx.currentFields))) {
    let __VLS_71;
    aFormItem;
    const __VLS_72 = __VLS_asFunctionalComponent1(__VLS_71, new __VLS_71({
        key: (field),
        label: (field),
    }));
    const __VLS_73 = __VLS_72({
        key: (field),
        label: (field),
    }, ...__VLS_functionalComponentArgsRest(__VLS_72));
    const { default: __VLS_76 } = __VLS_74.slots;
    let __VLS_77;
    aInput;
    const __VLS_78 = __VLS_asFunctionalComponent1(__VLS_77, new __VLS_77({
        value: (__VLS_ctx.form[field]),
    }));
    const __VLS_79 = __VLS_78({
        value: (__VLS_ctx.form[field]),
    }, ...__VLS_functionalComponentArgsRest(__VLS_78));
    [modalVisible, modalTitle, submitForm, form, form, currentFields,];
    var __VLS_74;
    [];
}
[];
var __VLS_68;
[];
var __VLS_60;
var __VLS_61;
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
//# sourceMappingURL=modules.vue.js.map