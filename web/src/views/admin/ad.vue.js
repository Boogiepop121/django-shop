import { message } from 'ant-design-vue';
import { createApi, listApi, updateApi, deleteApi } from '/@/api/admin/ad';
import { BASE_URL } from "/@/store/constants";
const columns = reactive([
    {
        title: '序号',
        dataIndex: 'index',
        key: 'index',
        align: 'center'
    },
    {
        title: '图片',
        dataIndex: 'imageUrl',
        key: 'imageUrl',
        align: 'center',
    },
    {
        title: '跳转链接',
        dataIndex: 'link',
        key: 'link',
        align: 'center'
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
const beforeUpload = (file) => {
    const fileName = new Date().getTime().toString() + '.' + file.type.substring(6);
    const copyFile = new File([file], fileName);
    console.log(copyFile);
    modal.form.imageFile = copyFile;
    return false;
};
const fileList = ref([]);
const data = reactive({
    list: [],
    loading: false,
    currentAdminUserName: '',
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
        image: undefined,
        imageFile: undefined,
        imageUrl: undefined,
        link: undefined,
    },
    rules: {
        link: [{ required: true, message: '请输入', trigger: 'change' }],
    },
});
const myform = ref();
onMounted(() => {
    getList();
});
const getList = () => {
    data.loading = true;
    listApi({
        keyword: data.keyword,
    })
        .then((res) => {
        data.loading = false;
        console.log(res);
        res.data.forEach((item, index) => {
            item.index = index + 1;
            if (item.image) {
                item.imageUrl = BASE_URL + item.image;
            }
        });
        data.list = res.data;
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
const confirmDelete = (record) => {
    console.log('delete', record);
    deleteApi({ ids: record.id })
        .then((res) => {
        getList();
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
        getList();
    })
        .catch((err) => {
        message.error(err.msg || '操作失败');
    });
};
const handleOk = () => {
    myform.value?.validate()
        .then(() => {
        const formData = new FormData();
        if (modal.form.link) {
            formData.append('link', modal.form.link);
        }
        if (modal.form.imageFile) {
            formData.append('image', modal.form.imageFile);
        }
        if (modal.editFlag) {
            updateApi({
                id: modal.form.id
            }, formData)
                .then((res) => {
                hideModal();
                getList();
            })
                .catch((err) => {
                console.log(err);
                message.error(err.msg || '操作失败');
            });
        }
        else {
            createApi(formData)
                .then((res) => {
                hideModal();
                getList();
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
    dataSource: (__VLS_ctx.data.list),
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
    dataSource: (__VLS_ctx.data.list),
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
    if (column.key === 'imageUrl') {
        __VLS_asFunctionalElement1(__VLS_intrinsics.img)({
            src: (text),
            ...{ style: {} },
        });
    }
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
    label: "广告图片",
}));
const __VLS_73 = __VLS_72({
    label: "广告图片",
}, ...__VLS_functionalComponentArgsRest(__VLS_72));
const { default: __VLS_76 } = __VLS_74.slots;
let __VLS_77;
aUploadDragger;
const __VLS_78 = __VLS_asFunctionalComponent1(__VLS_77, new __VLS_77({
    name: "file",
    accept: "image/*",
    multiple: (false),
    beforeUpload: (__VLS_ctx.beforeUpload),
}));
const __VLS_79 = __VLS_78({
    name: "file",
    accept: "image/*",
    multiple: (false),
    beforeUpload: (__VLS_ctx.beforeUpload),
}, ...__VLS_functionalComponentArgsRest(__VLS_78));
const { default: __VLS_82 } = __VLS_80.slots;
__VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
    ...{ class: "ant-upload-text" },
});
;
[modal, modal, modal, modal, handleCancel, handleOk, beforeUpload,];
var __VLS_80;
[];
var __VLS_74;
[];
var __VLS_68;
let __VLS_83;
aCol;
const __VLS_84 = __VLS_asFunctionalComponent1(__VLS_83, new __VLS_83({
    span: "24",
}));
const __VLS_85 = __VLS_84({
    span: "24",
}, ...__VLS_functionalComponentArgsRest(__VLS_84));
const { default: __VLS_88 } = __VLS_86.slots;
let __VLS_89;
aFormItem;
const __VLS_90 = __VLS_asFunctionalComponent1(__VLS_89, new __VLS_89({
    label: "跳转链接",
    name: "link",
}));
const __VLS_91 = __VLS_90({
    label: "跳转链接",
    name: "link",
}, ...__VLS_functionalComponentArgsRest(__VLS_90));
const { default: __VLS_94 } = __VLS_92.slots;
let __VLS_95;
aInput;
const __VLS_96 = __VLS_asFunctionalComponent1(__VLS_95, new __VLS_95({
    placeholder: "请输入",
    value: (__VLS_ctx.modal.form.link),
}));
const __VLS_97 = __VLS_96({
    placeholder: "请输入",
    value: (__VLS_ctx.modal.form.link),
}, ...__VLS_functionalComponentArgsRest(__VLS_96));
[modal,];
var __VLS_92;
[];
var __VLS_86;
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
//# sourceMappingURL=ad.vue.js.map