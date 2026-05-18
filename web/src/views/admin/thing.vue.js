import { message } from 'ant-design-vue';
import { createApi, listApi, updateApi, deleteApi } from '/@/api/admin/thing';
import { listApi as listClassificationApi } from '/@/api/admin/classification';
import { listApi as listTagApi } from '/@/api/admin/tag';
import { BASE_URL } from '/@/store/constants';
const columns = reactive([
    {
        title: '序号',
        dataIndex: 'index',
        key: 'index',
        width: 60,
    },
    {
        title: '名称',
        dataIndex: 'title',
        key: 'title',
    },
    {
        title: '价格',
        dataIndex: 'price',
        key: 'price',
    },
    {
        title: '状态',
        dataIndex: 'status',
        key: 'status',
        customRender: ({ text, record, index, column }) => (text === '0' ? '上架' : '下架'),
    },
    {
        title: '库存',
        dataIndex: 'repertory',
        key: 'repertory',
    },
    {
        title: '简介',
        dataIndex: 'description',
        key: 'description',
        customRender: ({ text, record, index, column }) => (text ? text.substring(0, 10) + '...' : '--'),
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
    dataList: [],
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
    cData: [],
    tagData: [{}],
    form: {
        id: undefined,
        title: undefined,
        classification: undefined,
        tag: [],
        repertory: undefined,
        price: undefined,
        status: undefined,
        cover: undefined,
        coverUrl: undefined,
        imageFile: undefined,
    },
    rules: {
        title: [{ required: true, message: '请输入名称', trigger: 'change' }],
        classification: [{ required: true, message: '请选择分类', trigger: 'change' }],
        repertory: [{ required: true, message: '请输入库存', trigger: 'change' }],
        price: [{ required: true, message: '请输入定价', trigger: 'change' }],
        status: [{ required: true, message: '请选择状态', trigger: 'change' }],
    },
});
const myform = ref();
onMounted(() => {
    getDataList();
    getCDataList();
    getTagDataList();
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
        data.dataList = res.data;
    })
        .catch((err) => {
        data.loading = false;
        console.log(err);
    });
};
const getCDataList = () => {
    listClassificationApi({}).then((res) => {
        modal.cData = res.data;
    });
};
const getTagDataList = () => {
    listTagApi({}).then((res) => {
        res.data.forEach((item, index) => {
            item.index = index + 1;
        });
        modal.tagData = res.data;
    });
};
const onSearchChange = (e) => {
    data.keyword = e?.target?.value;
    console.log(data.keyword);
};
const onSearch = () => {
    getDataList();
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
    modal.form.cover = undefined;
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
        if (record[key]) {
            modal.form[key] = record[key];
        }
    }
    if (modal.form.cover) {
        modal.form.coverUrl = BASE_URL + modal.form.cover;
        modal.form.cover = undefined;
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
        const formData = new FormData();
        if (modal.editFlag) {
            formData.append('id', modal.form.id);
        }
        formData.append('title', modal.form.title);
        if (modal.form.classification) {
            formData.append('classification', modal.form.classification);
        }
        if (modal.form.tag) {
            modal.form.tag.forEach(function (value) {
                if (value) {
                    formData.append('tag', value);
                }
            });
        }
        if (modal.form.imageFile) {
            formData.append('cover', modal.form.imageFile);
        }
        formData.append('description', modal.form.description || '');
        formData.append('price', modal.form.price || '');
        if (modal.form.repertory >= 0) {
            formData.append('repertory', modal.form.repertory);
        }
        if (modal.form.status) {
            formData.append('status', modal.form.status);
        }
        if (modal.editFlag) {
            updateApi({
                id: modal.form.id,
            }, formData)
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
            createApi(formData)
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
    fileList.value = [];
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
let __VLS_22;
aInputSearch;
const __VLS_23 = __VLS_asFunctionalComponent1(__VLS_22, new __VLS_22({
    ...{ 'onSearch': {} },
    ...{ 'onChange': {} },
    addonBefore: "名称",
    enterButton: true,
}));
const __VLS_24 = __VLS_23({
    ...{ 'onSearch': {} },
    ...{ 'onChange': {} },
    addonBefore: "名称",
    enterButton: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_23));
let __VLS_27;
const __VLS_28 = ({ search: {} },
    { onSearch: (__VLS_ctx.onSearch) });
const __VLS_29 = ({ change: {} },
    { onChange: (__VLS_ctx.onSearchChange) });
var __VLS_25;
var __VLS_26;
[onSearch, onSearchChange,];
var __VLS_3;
let __VLS_30;
aTable;
const __VLS_31 = __VLS_asFunctionalComponent1(__VLS_30, new __VLS_30({
    size: "middle",
    rowKey: "id",
    loading: (__VLS_ctx.data.loading),
    columns: (__VLS_ctx.columns),
    dataSource: (__VLS_ctx.data.dataList),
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
const __VLS_32 = __VLS_31({
    size: "middle",
    rowKey: "id",
    loading: (__VLS_ctx.data.loading),
    columns: (__VLS_ctx.columns),
    dataSource: (__VLS_ctx.data.dataList),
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
}, ...__VLS_functionalComponentArgsRest(__VLS_31));
const { default: __VLS_35 } = __VLS_33.slots;
{
    const { bodyCell: __VLS_36 } = __VLS_33.slots;
    const [{ text, record, index, column }] = __VLS_vSlot(__VLS_36);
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
        let __VLS_37;
        aDivider;
        const __VLS_38 = __VLS_asFunctionalComponent1(__VLS_37, new __VLS_37({
            type: "vertical",
        }));
        const __VLS_39 = __VLS_38({
            type: "vertical",
        }, ...__VLS_functionalComponentArgsRest(__VLS_38));
        let __VLS_42;
        aPopconfirm;
        const __VLS_43 = __VLS_asFunctionalComponent1(__VLS_42, new __VLS_42({
            ...{ 'onConfirm': {} },
            title: "确定删除?",
            okText: "是",
            cancelText: "否",
        }));
        const __VLS_44 = __VLS_43({
            ...{ 'onConfirm': {} },
            title: "确定删除?",
            okText: "是",
            cancelText: "否",
        }, ...__VLS_functionalComponentArgsRest(__VLS_43));
        let __VLS_47;
        const __VLS_48 = ({ confirm: {} },
            { onConfirm: (...[$event]) => {
                    if (!(column.key === 'operation'))
                        return;
                    __VLS_ctx.confirmDelete(record);
                    [confirmDelete,];
                } });
        const { default: __VLS_49 } = __VLS_45.slots;
        __VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
            href: "#",
        });
        [];
        var __VLS_45;
        var __VLS_46;
    }
    [];
}
[];
var __VLS_33;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
let __VLS_50;
aModal;
const __VLS_51 = __VLS_asFunctionalComponent1(__VLS_50, new __VLS_50({
    ...{ 'onCancel': {} },
    ...{ 'onOk': {} },
    visible: (__VLS_ctx.modal.visile),
    forceRender: (true),
    title: (__VLS_ctx.modal.title),
    width: "880px",
    okText: "确认",
    cancelText: "取消",
}));
const __VLS_52 = __VLS_51({
    ...{ 'onCancel': {} },
    ...{ 'onOk': {} },
    visible: (__VLS_ctx.modal.visile),
    forceRender: (true),
    title: (__VLS_ctx.modal.title),
    width: "880px",
    okText: "确认",
    cancelText: "取消",
}, ...__VLS_functionalComponentArgsRest(__VLS_51));
let __VLS_55;
const __VLS_56 = ({ cancel: {} },
    { onCancel: (__VLS_ctx.handleCancel) });
const __VLS_57 = ({ ok: {} },
    { onOk: (__VLS_ctx.handleOk) });
const { default: __VLS_58 } = __VLS_53.slots;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
let __VLS_59;
aForm;
const __VLS_60 = __VLS_asFunctionalComponent1(__VLS_59, new __VLS_59({
    ref: "myform",
    labelCol: ({ style: { width: '80px' } }),
    model: (__VLS_ctx.modal.form),
    rules: (__VLS_ctx.modal.rules),
}));
const __VLS_61 = __VLS_60({
    ref: "myform",
    labelCol: ({ style: { width: '80px' } }),
    model: (__VLS_ctx.modal.form),
    rules: (__VLS_ctx.modal.rules),
}, ...__VLS_functionalComponentArgsRest(__VLS_60));
var __VLS_64;
const { default: __VLS_66 } = __VLS_62.slots;
let __VLS_67;
aRow;
const __VLS_68 = __VLS_asFunctionalComponent1(__VLS_67, new __VLS_67({
    gutter: (24),
}));
const __VLS_69 = __VLS_68({
    gutter: (24),
}, ...__VLS_functionalComponentArgsRest(__VLS_68));
const { default: __VLS_72 } = __VLS_70.slots;
let __VLS_73;
aCol;
const __VLS_74 = __VLS_asFunctionalComponent1(__VLS_73, new __VLS_73({
    span: "24",
}));
const __VLS_75 = __VLS_74({
    span: "24",
}, ...__VLS_functionalComponentArgsRest(__VLS_74));
const { default: __VLS_78 } = __VLS_76.slots;
let __VLS_79;
aFormItem;
const __VLS_80 = __VLS_asFunctionalComponent1(__VLS_79, new __VLS_79({
    label: "商品名称",
    name: "title",
}));
const __VLS_81 = __VLS_80({
    label: "商品名称",
    name: "title",
}, ...__VLS_functionalComponentArgsRest(__VLS_80));
const { default: __VLS_84 } = __VLS_82.slots;
let __VLS_85;
aInput;
const __VLS_86 = __VLS_asFunctionalComponent1(__VLS_85, new __VLS_85({
    placeholder: "请输入",
    value: (__VLS_ctx.modal.form.title),
}));
const __VLS_87 = __VLS_86({
    placeholder: "请输入",
    value: (__VLS_ctx.modal.form.title),
}, ...__VLS_functionalComponentArgsRest(__VLS_86));
[modal, modal, modal, modal, modal, handleCancel, handleOk,];
var __VLS_82;
[];
var __VLS_76;
let __VLS_90;
aCol;
const __VLS_91 = __VLS_asFunctionalComponent1(__VLS_90, new __VLS_90({
    span: "12",
}));
const __VLS_92 = __VLS_91({
    span: "12",
}, ...__VLS_functionalComponentArgsRest(__VLS_91));
const { default: __VLS_95 } = __VLS_93.slots;
let __VLS_96;
aFormItem;
const __VLS_97 = __VLS_asFunctionalComponent1(__VLS_96, new __VLS_96({
    label: "分类",
    name: "classification",
}));
const __VLS_98 = __VLS_97({
    label: "分类",
    name: "classification",
}, ...__VLS_functionalComponentArgsRest(__VLS_97));
const { default: __VLS_101 } = __VLS_99.slots;
let __VLS_102;
aSelect;
const __VLS_103 = __VLS_asFunctionalComponent1(__VLS_102, new __VLS_102({
    placeholder: "请选择",
    allowClear: true,
    options: (__VLS_ctx.modal.cData),
    fieldNames: ({ label: 'title', value: 'id' }),
    value: (__VLS_ctx.modal.form.classification),
}));
const __VLS_104 = __VLS_103({
    placeholder: "请选择",
    allowClear: true,
    options: (__VLS_ctx.modal.cData),
    fieldNames: ({ label: 'title', value: 'id' }),
    value: (__VLS_ctx.modal.form.classification),
}, ...__VLS_functionalComponentArgsRest(__VLS_103));
[modal, modal,];
var __VLS_99;
[];
var __VLS_93;
let __VLS_107;
aCol;
const __VLS_108 = __VLS_asFunctionalComponent1(__VLS_107, new __VLS_107({
    span: "12",
}));
const __VLS_109 = __VLS_108({
    span: "12",
}, ...__VLS_functionalComponentArgsRest(__VLS_108));
const { default: __VLS_112 } = __VLS_110.slots;
let __VLS_113;
aFormItem;
const __VLS_114 = __VLS_asFunctionalComponent1(__VLS_113, new __VLS_113({
    label: "标签",
}));
const __VLS_115 = __VLS_114({
    label: "标签",
}, ...__VLS_functionalComponentArgsRest(__VLS_114));
const { default: __VLS_118 } = __VLS_116.slots;
let __VLS_119;
aSelect;
const __VLS_120 = __VLS_asFunctionalComponent1(__VLS_119, new __VLS_119({
    mode: "multiple",
    placeholder: "请选择",
    allowClear: true,
    value: (__VLS_ctx.modal.form.tag),
}));
const __VLS_121 = __VLS_120({
    mode: "multiple",
    placeholder: "请选择",
    allowClear: true,
    value: (__VLS_ctx.modal.form.tag),
}, ...__VLS_functionalComponentArgsRest(__VLS_120));
const { default: __VLS_124 } = __VLS_122.slots;
for (const [item] of __VLS_vFor((__VLS_ctx.modal.tagData))) {
    let __VLS_125;
    aSelectOption;
    const __VLS_126 = __VLS_asFunctionalComponent1(__VLS_125, new __VLS_125({
        value: (item.id),
    }));
    const __VLS_127 = __VLS_126({
        value: (item.id),
    }, ...__VLS_functionalComponentArgsRest(__VLS_126));
    const { default: __VLS_130 } = __VLS_128.slots;
    (item.title);
    [modal, modal,];
    var __VLS_128;
    [];
}
[];
var __VLS_122;
[];
var __VLS_116;
[];
var __VLS_110;
let __VLS_131;
aCol;
const __VLS_132 = __VLS_asFunctionalComponent1(__VLS_131, new __VLS_131({
    span: "24",
}));
const __VLS_133 = __VLS_132({
    span: "24",
}, ...__VLS_functionalComponentArgsRest(__VLS_132));
const { default: __VLS_136 } = __VLS_134.slots;
let __VLS_137;
aFormItem;
const __VLS_138 = __VLS_asFunctionalComponent1(__VLS_137, new __VLS_137({
    label: "封面",
}));
const __VLS_139 = __VLS_138({
    label: "封面",
}, ...__VLS_functionalComponentArgsRest(__VLS_138));
const { default: __VLS_142 } = __VLS_140.slots;
let __VLS_143;
aUploadDragger;
const __VLS_144 = __VLS_asFunctionalComponent1(__VLS_143, new __VLS_143({
    name: "file",
    accept: "image/*",
    multiple: (false),
    beforeUpload: (__VLS_ctx.beforeUpload),
    fileList: (__VLS_ctx.fileList),
}));
const __VLS_145 = __VLS_144({
    name: "file",
    accept: "image/*",
    multiple: (false),
    beforeUpload: (__VLS_ctx.beforeUpload),
    fileList: (__VLS_ctx.fileList),
}, ...__VLS_functionalComponentArgsRest(__VLS_144));
const { default: __VLS_148 } = __VLS_146.slots;
__VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
    ...{ class: "ant-upload-drag-icon" },
});
;
if (__VLS_ctx.modal.form.coverUrl) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.img)({
        src: (__VLS_ctx.modal.form.coverUrl),
        ...{ style: {} },
    });
}
else {
    let __VLS_149;
    fileImageOutlined;
    const __VLS_150 = __VLS_asFunctionalComponent1(__VLS_149, new __VLS_149({}));
    const __VLS_151 = __VLS_150({}, ...__VLS_functionalComponentArgsRest(__VLS_150));
}
__VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
    ...{ class: "ant-upload-text" },
});
;
[modal, modal, beforeUpload, fileList,];
var __VLS_146;
[];
var __VLS_140;
[];
var __VLS_134;
let __VLS_154;
aCol;
const __VLS_155 = __VLS_asFunctionalComponent1(__VLS_154, new __VLS_154({
    span: "24",
}));
const __VLS_156 = __VLS_155({
    span: "24",
}, ...__VLS_functionalComponentArgsRest(__VLS_155));
const { default: __VLS_159 } = __VLS_157.slots;
let __VLS_160;
aFormItem;
const __VLS_161 = __VLS_asFunctionalComponent1(__VLS_160, new __VLS_160({
    label: "内容简介",
}));
const __VLS_162 = __VLS_161({
    label: "内容简介",
}, ...__VLS_functionalComponentArgsRest(__VLS_161));
const { default: __VLS_165 } = __VLS_163.slots;
let __VLS_166;
aTextarea;
const __VLS_167 = __VLS_asFunctionalComponent1(__VLS_166, new __VLS_166({
    placeholder: "请输入",
    value: (__VLS_ctx.modal.form.description),
}));
const __VLS_168 = __VLS_167({
    placeholder: "请输入",
    value: (__VLS_ctx.modal.form.description),
}, ...__VLS_functionalComponentArgsRest(__VLS_167));
[modal,];
var __VLS_163;
[];
var __VLS_157;
let __VLS_171;
aCol;
const __VLS_172 = __VLS_asFunctionalComponent1(__VLS_171, new __VLS_171({
    span: "12",
}));
const __VLS_173 = __VLS_172({
    span: "12",
}, ...__VLS_functionalComponentArgsRest(__VLS_172));
const { default: __VLS_176 } = __VLS_174.slots;
let __VLS_177;
aFormItem;
const __VLS_178 = __VLS_asFunctionalComponent1(__VLS_177, new __VLS_177({
    label: "定价",
    name: "price",
}));
const __VLS_179 = __VLS_178({
    label: "定价",
    name: "price",
}, ...__VLS_functionalComponentArgsRest(__VLS_178));
const { default: __VLS_182 } = __VLS_180.slots;
let __VLS_183;
aInputNumber;
const __VLS_184 = __VLS_asFunctionalComponent1(__VLS_183, new __VLS_183({
    placeholder: "请输入",
    min: (0),
    value: (__VLS_ctx.modal.form.price),
    ...{ style: {} },
}));
const __VLS_185 = __VLS_184({
    placeholder: "请输入",
    min: (0),
    value: (__VLS_ctx.modal.form.price),
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_184));
[modal,];
var __VLS_180;
[];
var __VLS_174;
let __VLS_188;
aCol;
const __VLS_189 = __VLS_asFunctionalComponent1(__VLS_188, new __VLS_188({
    span: "12",
}));
const __VLS_190 = __VLS_189({
    span: "12",
}, ...__VLS_functionalComponentArgsRest(__VLS_189));
const { default: __VLS_193 } = __VLS_191.slots;
let __VLS_194;
aFormItem;
const __VLS_195 = __VLS_asFunctionalComponent1(__VLS_194, new __VLS_194({
    label: "状态",
    name: "status",
}));
const __VLS_196 = __VLS_195({
    label: "状态",
    name: "status",
}, ...__VLS_functionalComponentArgsRest(__VLS_195));
const { default: __VLS_199 } = __VLS_197.slots;
let __VLS_200;
aSelect;
const __VLS_201 = __VLS_asFunctionalComponent1(__VLS_200, new __VLS_200({
    placeholder: "请选择",
    allowClear: true,
    value: (__VLS_ctx.modal.form.status),
}));
const __VLS_202 = __VLS_201({
    placeholder: "请选择",
    allowClear: true,
    value: (__VLS_ctx.modal.form.status),
}, ...__VLS_functionalComponentArgsRest(__VLS_201));
const { default: __VLS_205 } = __VLS_203.slots;
let __VLS_206;
aSelectOption;
const __VLS_207 = __VLS_asFunctionalComponent1(__VLS_206, new __VLS_206({
    key: "0",
    value: "0",
}));
const __VLS_208 = __VLS_207({
    key: "0",
    value: "0",
}, ...__VLS_functionalComponentArgsRest(__VLS_207));
const { default: __VLS_211 } = __VLS_209.slots;
[modal,];
var __VLS_209;
let __VLS_212;
aSelectOption;
const __VLS_213 = __VLS_asFunctionalComponent1(__VLS_212, new __VLS_212({
    key: "1",
    value: "1",
}));
const __VLS_214 = __VLS_213({
    key: "1",
    value: "1",
}, ...__VLS_functionalComponentArgsRest(__VLS_213));
const { default: __VLS_217 } = __VLS_215.slots;
[];
var __VLS_215;
[];
var __VLS_203;
[];
var __VLS_197;
[];
var __VLS_191;
let __VLS_218;
aCol;
const __VLS_219 = __VLS_asFunctionalComponent1(__VLS_218, new __VLS_218({
    span: "12",
}));
const __VLS_220 = __VLS_219({
    span: "12",
}, ...__VLS_functionalComponentArgsRest(__VLS_219));
const { default: __VLS_223 } = __VLS_221.slots;
let __VLS_224;
aFormItem;
const __VLS_225 = __VLS_asFunctionalComponent1(__VLS_224, new __VLS_224({
    label: "库存",
    name: "repertory",
}));
const __VLS_226 = __VLS_225({
    label: "库存",
    name: "repertory",
}, ...__VLS_functionalComponentArgsRest(__VLS_225));
const { default: __VLS_229 } = __VLS_227.slots;
let __VLS_230;
aInputNumber;
const __VLS_231 = __VLS_asFunctionalComponent1(__VLS_230, new __VLS_230({
    placeholder: "请输入",
    min: (0),
    value: (__VLS_ctx.modal.form.repertory),
    ...{ style: {} },
}));
const __VLS_232 = __VLS_231({
    placeholder: "请输入",
    min: (0),
    value: (__VLS_ctx.modal.form.repertory),
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_231));
[modal,];
var __VLS_227;
[];
var __VLS_221;
[];
var __VLS_70;
[];
var __VLS_62;
[];
var __VLS_53;
var __VLS_54;
var __VLS_65 = __VLS_64;
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
//# sourceMappingURL=thing.vue.js.map