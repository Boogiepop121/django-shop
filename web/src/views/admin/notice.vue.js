import { message } from 'ant-design-vue';
import { createApi, listApi, updateApi, deleteApi } from '/@/api/admin/notice';
const columns = reactive([
    {
        title: '序号',
        dataIndex: 'index',
        key: 'index',
        align: 'center'
    },
    {
        title: '标题',
        dataIndex: 'title',
        key: 'title',
        align: 'center'
    },
    {
        title: '内容',
        dataIndex: 'content',
        key: 'content',
        align: 'center',
        customRender: ({ text, record, index, column }) => text?.substring(0, 20) + '...',
    },
    {
        title: '操作',
        dataIndex: 'action',
        key: 'operation',
        align: 'center',
        fixed: 'right',
        width: 140,
    },
]);
const data = reactive({
    noticeList: [],
    loading: false,
    keyword: '',
    selectedRowKeys: [],
    pageSize: 10,
    page: 1,
});
const modal = reactive({
    visile: false,
    editFlag: false,
    title: '',
    form: {
        id: undefined,
        title: undefined,
    },
    rules: {
        title: [{ required: true, message: '请输入', trigger: 'change' }],
    },
});
const myform = ref();
onMounted(() => {
    getDataList();
});
const getDataList = () => {
    data.loading = true;
    listApi({
        keyword: data.keyword,
    })
        .then((res) => {
        data.loading = false;
        console.log(res);
        res.data.forEach((item, index) => {
            item.index = index + 1;
        });
        data.noticeList = res.data;
        data.loading = false;
    })
        .catch((err) => {
        data.loading = false;
        console.log(err);
    });
};
const rowSelection = ref({
    onChange: (selectedRowKeys, selectedRows) => {
        console.log(`selectedRowKeys: ${selectedRowKeys}`, 'selectedRows: ', selectedRows);
        data.selectedRowKeys = selectedRowKeys;
    },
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
};
const confirmDelete = (record) => {
    console.log('delete', record);
    deleteApi({ ids: record.id })
        .then((res) => {
        getDataList();
    })
        .catch((err) => {
        message.error(err.msg || '操作失败');
    });
};
const handleBatchDelete = () => {
    console.log(data.selectedRowKeys);
    if (data.selectedRowKeys.length <= 0) {
        console.log('hello');
        message.warn('请勾选删除项');
        return;
    }
    deleteApi({ ids: data.selectedRowKeys.join(',') })
        .then((res) => {
        message.success('删除成功');
        data.selectedRowKeys = [];
        getDataList();
    })
        .catch((err) => {
        message.error(err.msg || '操作失败');
    });
};
const handleOk = () => {
    myform.value
        ?.validate()
        .then(() => {
        if (modal.editFlag) {
            updateApi({
                id: modal.form.id
            }, modal.form)
                .then((res) => {
                hideModal();
                getDataList();
            })
                .catch((err) => {
                console.log(err);
                message.error(err.msg || '操作失败');
            });
        }
        else {
            createApi(modal.form)
                .then((res) => {
                hideModal();
                getDataList();
            })
                .catch((err) => {
                console.log(err);
                message.error(err.msg || '操作失败');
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
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "page-view" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "table-operations" },
});
;
let __VLS_0;
aSpace;
const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new __VLS_0({}));
const __VLS_2 = __VLS_1({}, ...__VLS_functionalComponentArgsRest(__VLS_1));
const { default: __VLS_5 } = __VLS_3.slots;
let __VLS_6;
aButton;
const __VLS_7 = __VLS_asFunctionalComponent1(__VLS_6, new __VLS_6({
    ...{ 'onClick': {} },
    type: "primary",
}));
const __VLS_8 = __VLS_7({
    ...{ 'onClick': {} },
    type: "primary",
}, ...__VLS_functionalComponentArgsRest(__VLS_7));
let __VLS_11;
const __VLS_12 = ({ click: {} },
    { onClick: (__VLS_ctx.handleAdd) });
const { default: __VLS_13 } = __VLS_9.slots;
[handleAdd,];
var __VLS_9;
var __VLS_10;
let __VLS_14;
aButton;
const __VLS_15 = __VLS_asFunctionalComponent1(__VLS_14, new __VLS_14({
    ...{ 'onClick': {} },
}));
const __VLS_16 = __VLS_15({
    ...{ 'onClick': {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_15));
let __VLS_19;
const __VLS_20 = ({ click: {} },
    { onClick: (__VLS_ctx.handleBatchDelete) });
const { default: __VLS_21 } = __VLS_17.slots;
[handleBatchDelete,];
var __VLS_17;
var __VLS_18;
[];
var __VLS_3;
let __VLS_22;
aTable;
const __VLS_23 = __VLS_asFunctionalComponent1(__VLS_22, new __VLS_22({
    size: "middle",
    rowKey: "id",
    loading: (__VLS_ctx.data.loading),
    columns: (__VLS_ctx.columns),
    dataSource: (__VLS_ctx.data.noticeList),
    scroll: ({ x: 'max-content' }),
    rowSelection: (__VLS_ctx.rowSelection),
    pagination: ({
        size: 'default',
        current: __VLS_ctx.data.page,
        pageSize: __VLS_ctx.data.pageSize,
        onChange: (current) => (__VLS_ctx.data.page = current),
        showSizeChanger: false,
        showTotal: (total) => `共${total}条数据`,
    }),
}));
const __VLS_24 = __VLS_23({
    size: "middle",
    rowKey: "id",
    loading: (__VLS_ctx.data.loading),
    columns: (__VLS_ctx.columns),
    dataSource: (__VLS_ctx.data.noticeList),
    scroll: ({ x: 'max-content' }),
    rowSelection: (__VLS_ctx.rowSelection),
    pagination: ({
        size: 'default',
        current: __VLS_ctx.data.page,
        pageSize: __VLS_ctx.data.pageSize,
        onChange: (current) => (__VLS_ctx.data.page = current),
        showSizeChanger: false,
        showTotal: (total) => `共${total}条数据`,
    }),
}, ...__VLS_functionalComponentArgsRest(__VLS_23));
const { default: __VLS_27 } = __VLS_25.slots;
{
    const { bodyCell: __VLS_28 } = __VLS_25.slots;
    const [{ text, record, index, column }] = __VLS_vSlot(__VLS_28);
    if (column.key === 'operation') {
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
            ...{ onClick: (...[$event]) => {
                    if (!(column.key === 'operation'))
                        return;
                    __VLS_ctx.handleEdit(record);
                    [data, data, data, data, data, columns, rowSelection, handleEdit,];
                } },
        });
        let __VLS_29;
        aDivider;
        const __VLS_30 = __VLS_asFunctionalComponent1(__VLS_29, new __VLS_29({
            type: "vertical",
        }));
        const __VLS_31 = __VLS_30({
            type: "vertical",
        }, ...__VLS_functionalComponentArgsRest(__VLS_30));
        let __VLS_34;
        aPopconfirm;
        const __VLS_35 = __VLS_asFunctionalComponent1(__VLS_34, new __VLS_34({
            ...{ 'onConfirm': {} },
            title: "确定删除?",
            okText: "是",
            cancelText: "否",
        }));
        const __VLS_36 = __VLS_35({
            ...{ 'onConfirm': {} },
            title: "确定删除?",
            okText: "是",
            cancelText: "否",
        }, ...__VLS_functionalComponentArgsRest(__VLS_35));
        let __VLS_39;
        const __VLS_40 = ({ confirm: {} },
            { onConfirm: (...[$event]) => {
                    if (!(column.key === 'operation'))
                        return;
                    __VLS_ctx.confirmDelete(record);
                    [confirmDelete,];
                } });
        const { default: __VLS_41 } = __VLS_37.slots;
        __VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
            href: "#",
        });
        [];
        var __VLS_37;
        var __VLS_38;
    }
    [];
}
[];
var __VLS_25;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
let __VLS_42;
aModal;
const __VLS_43 = __VLS_asFunctionalComponent1(__VLS_42, new __VLS_42({
    ...{ 'onCancel': {} },
    ...{ 'onOk': {} },
    visible: (__VLS_ctx.modal.visile),
    forceRender: (true),
    title: (__VLS_ctx.modal.title),
    okText: "确认",
    cancelText: "取消",
}));
const __VLS_44 = __VLS_43({
    ...{ 'onCancel': {} },
    ...{ 'onOk': {} },
    visible: (__VLS_ctx.modal.visile),
    forceRender: (true),
    title: (__VLS_ctx.modal.title),
    okText: "确认",
    cancelText: "取消",
}, ...__VLS_functionalComponentArgsRest(__VLS_43));
let __VLS_47;
const __VLS_48 = ({ cancel: {} },
    { onCancel: (__VLS_ctx.handleCancel) });
const __VLS_49 = ({ ok: {} },
    { onOk: (__VLS_ctx.handleOk) });
const { default: __VLS_50 } = __VLS_45.slots;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
let __VLS_51;
aForm;
const __VLS_52 = __VLS_asFunctionalComponent1(__VLS_51, new __VLS_51({
    ref: "myform",
    labelCol: ({ style: { width: '80px' } }),
    model: (__VLS_ctx.modal.form),
    rules: (__VLS_ctx.modal.rules),
}));
const __VLS_53 = __VLS_52({
    ref: "myform",
    labelCol: ({ style: { width: '80px' } }),
    model: (__VLS_ctx.modal.form),
    rules: (__VLS_ctx.modal.rules),
}, ...__VLS_functionalComponentArgsRest(__VLS_52));
var __VLS_56;
const { default: __VLS_58 } = __VLS_54.slots;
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
    label: "标题",
    name: "title",
}));
const __VLS_73 = __VLS_72({
    label: "标题",
    name: "title",
}, ...__VLS_functionalComponentArgsRest(__VLS_72));
const { default: __VLS_76 } = __VLS_74.slots;
let __VLS_77;
aInput;
const __VLS_78 = __VLS_asFunctionalComponent1(__VLS_77, new __VLS_77({
    placeholder: "请输入标题",
    value: (__VLS_ctx.modal.form.title),
}));
const __VLS_79 = __VLS_78({
    placeholder: "请输入标题",
    value: (__VLS_ctx.modal.form.title),
}, ...__VLS_functionalComponentArgsRest(__VLS_78));
[modal, modal, modal, modal, modal, handleCancel, handleOk,];
var __VLS_74;
[];
var __VLS_68;
let __VLS_82;
aCol;
const __VLS_83 = __VLS_asFunctionalComponent1(__VLS_82, new __VLS_82({
    span: "24",
}));
const __VLS_84 = __VLS_83({
    span: "24",
}, ...__VLS_functionalComponentArgsRest(__VLS_83));
const { default: __VLS_87 } = __VLS_85.slots;
let __VLS_88;
aFormItem;
const __VLS_89 = __VLS_asFunctionalComponent1(__VLS_88, new __VLS_88({
    label: "通知内容",
    name: "content",
}));
const __VLS_90 = __VLS_89({
    label: "通知内容",
    name: "content",
}, ...__VLS_functionalComponentArgsRest(__VLS_89));
const { default: __VLS_93 } = __VLS_91.slots;
let __VLS_94;
aTextarea;
const __VLS_95 = __VLS_asFunctionalComponent1(__VLS_94, new __VLS_94({
    placeholder: "请输入内容",
    rows: (4),
    value: (__VLS_ctx.modal.form.content),
}));
const __VLS_96 = __VLS_95({
    placeholder: "请输入内容",
    rows: (4),
    value: (__VLS_ctx.modal.form.content),
}, ...__VLS_functionalComponentArgsRest(__VLS_95));
[modal,];
var __VLS_91;
[];
var __VLS_85;
[];
var __VLS_62;
[];
var __VLS_54;
[];
var __VLS_45;
var __VLS_46;
var __VLS_57 = __VLS_56;
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
//# sourceMappingURL=notice.vue.js.map