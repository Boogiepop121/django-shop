import { message } from 'ant-design-vue';
import { createApi, listApi, updateApi, deleteApi } from '/@/api/admin/user';
const columns = reactive([
    {
        title: '序号',
        dataIndex: 'index',
        key: 'index',
        align: 'center',
    },
    {
        title: '用户名',
        dataIndex: 'username',
        key: 'username',
        align: 'center',
    },
    {
        title: '昵称',
        dataIndex: 'nickname',
        key: 'nickname',
        align: 'center',
    },
    {
        title: '角色',
        dataIndex: 'role',
        key: 'role',
        align: 'center',
    },
    {
        title: '状态',
        dataIndex: 'status',
        key: 'status',
        align: 'center',
        customRender: ({ text, record, index, column }) => (text === '0' ? '正常' : '封号'),
    },
    {
        title: '邮箱',
        dataIndex: 'email',
        key: 'email',
        align: 'center',
    },
    {
        title: '手机号',
        dataIndex: 'mobile',
        key: 'mobile',
        align: 'center',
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
    modal.form.cover = copyFile;
    return false;
};
const fileList = ref([]);
const data = reactive({
    userList: [],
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
    roleData: [
        {
            id: '1',
            title: '管理员',
        },
        {
            id: '2',
            title: '普通用户',
        },
        {
            id: '3',
            title: '演示账号',
        },
    ],
    form: {
        id: undefined,
        username: undefined,
        password: undefined,
        role: undefined,
        status: undefined,
        nickname: undefined,
        email: undefined,
        mobile: undefined,
    },
    rules: {
        username: [{ required: true, message: '请输入', trigger: 'change' }],
        password: [{ required: true, message: '请输入', trigger: 'change' }],
        role: [{ required: true, message: '请选择', trigger: 'change' }],
        status: [{ required: true, message: '请选择', trigger: 'change' }],
    },
});
const myform = ref();
onMounted(() => {
    getUserList();
});
const getUserList = () => {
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
        data.userList = res.data;
    })
        .catch((err) => {
        data.loading = false;
        console.log(err);
    });
};
const onSearchChange = (e) => {
    data.keyword = e?.target?.value;
    console.log(data.keyword);
};
const onSearch = () => {
    getUserList();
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
        getUserList();
    })
        .catch((err) => {
        message.warn(err.msg || "操作失败");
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
        getUserList();
    })
        .catch((err) => {
        message.warn(err.msg || "操作失败");
    });
};
const handleOk = () => {
    myform.value
        ?.validate()
        .then(() => {
        const formData = new FormData();
        if (modal.form.username) {
            formData.append('username', modal.form.username);
        }
        if (modal.form.password) {
            formData.append('password', modal.form.password);
        }
        if (modal.form.nickname) {
            formData.append('nickname', modal.form.nickname);
        }
        if (modal.form.role) {
            formData.append('role', modal.form.role);
        }
        if (modal.form.status) {
            formData.append('status', modal.form.status);
        }
        if (modal.form.cover) {
            formData.append('cover', modal.form.cover);
        }
        if (modal.form.mobile) {
            formData.append('mobile', modal.form.mobile);
        }
        if (modal.form.email) {
            formData.append('email', modal.form.email);
        }
        if (modal.editFlag) {
            updateApi({
                id: modal.form.id
            }, formData)
                .then((res) => {
                hideModal();
                getUserList();
            })
                .catch((err) => {
                console.log(err);
                message.warn(err.msg || "操作失败");
            });
        }
        else {
            createApi(formData)
                .then((res) => {
                hideModal();
                getUserList();
            })
                .catch((err) => {
                console.log(err);
                message.warn(err.msg || "操作失败");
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
let __VLS_22;
aInputSearch;
const __VLS_23 = __VLS_asFunctionalComponent1(__VLS_22, new __VLS_22({
    ...{ 'onSearch': {} },
    ...{ 'onChange': {} },
    addonBefore: "用户名",
    enterButton: true,
}));
const __VLS_24 = __VLS_23({
    ...{ 'onSearch': {} },
    ...{ 'onChange': {} },
    addonBefore: "用户名",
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
    dataSource: (__VLS_ctx.data.userList),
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
    dataSource: (__VLS_ctx.data.userList),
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
    if (column.key === 'role') {
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
        if (text === '1') {
            __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
        }
        if (text === '2') {
            __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
        }
        if (text === '3') {
            __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
        }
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
    okText: "确认",
    cancelText: "取消",
}));
const __VLS_52 = __VLS_51({
    ...{ 'onCancel': {} },
    ...{ 'onOk': {} },
    visible: (__VLS_ctx.modal.visile),
    forceRender: (true),
    title: (__VLS_ctx.modal.title),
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
    label: "用户名",
    name: "username",
}));
const __VLS_81 = __VLS_80({
    label: "用户名",
    name: "username",
}, ...__VLS_functionalComponentArgsRest(__VLS_80));
const { default: __VLS_84 } = __VLS_82.slots;
let __VLS_85;
aInput;
const __VLS_86 = __VLS_asFunctionalComponent1(__VLS_85, new __VLS_85({
    disabled: (__VLS_ctx.modal.editFlag),
    placeholder: "请输入",
    value: (__VLS_ctx.modal.form.username),
    allowClear: true,
}));
const __VLS_87 = __VLS_86({
    disabled: (__VLS_ctx.modal.editFlag),
    placeholder: "请输入",
    value: (__VLS_ctx.modal.form.username),
    allowClear: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_86));
[modal, modal, modal, modal, modal, modal, handleCancel, handleOk,];
var __VLS_82;
[];
var __VLS_76;
if (!__VLS_ctx.modal.editFlag) {
    let __VLS_90;
    aCol;
    const __VLS_91 = __VLS_asFunctionalComponent1(__VLS_90, new __VLS_90({
        span: "24",
    }));
    const __VLS_92 = __VLS_91({
        span: "24",
    }, ...__VLS_functionalComponentArgsRest(__VLS_91));
    const { default: __VLS_95 } = __VLS_93.slots;
    let __VLS_96;
    aFormItem;
    const __VLS_97 = __VLS_asFunctionalComponent1(__VLS_96, new __VLS_96({
        label: "密码",
        name: "password",
    }));
    const __VLS_98 = __VLS_97({
        label: "密码",
        name: "password",
    }, ...__VLS_functionalComponentArgsRest(__VLS_97));
    const { default: __VLS_101 } = __VLS_99.slots;
    let __VLS_102;
    aInput;
    const __VLS_103 = __VLS_asFunctionalComponent1(__VLS_102, new __VLS_102({
        placeholder: "请输入",
        type: "password",
        value: (__VLS_ctx.modal.form.password),
        allowClear: true,
    }));
    const __VLS_104 = __VLS_103({
        placeholder: "请输入",
        type: "password",
        value: (__VLS_ctx.modal.form.password),
        allowClear: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_103));
    [modal, modal,];
    var __VLS_99;
    [];
    var __VLS_93;
}
let __VLS_107;
aCol;
const __VLS_108 = __VLS_asFunctionalComponent1(__VLS_107, new __VLS_107({
    span: "24",
}));
const __VLS_109 = __VLS_108({
    span: "24",
}, ...__VLS_functionalComponentArgsRest(__VLS_108));
const { default: __VLS_112 } = __VLS_110.slots;
let __VLS_113;
aFormItem;
const __VLS_114 = __VLS_asFunctionalComponent1(__VLS_113, new __VLS_113({
    label: "昵称",
    name: "nickname",
}));
const __VLS_115 = __VLS_114({
    label: "昵称",
    name: "nickname",
}, ...__VLS_functionalComponentArgsRest(__VLS_114));
const { default: __VLS_118 } = __VLS_116.slots;
let __VLS_119;
aInput;
const __VLS_120 = __VLS_asFunctionalComponent1(__VLS_119, new __VLS_119({
    placeholder: "请输入",
    value: (__VLS_ctx.modal.form.nickname),
    allowClear: true,
}));
const __VLS_121 = __VLS_120({
    placeholder: "请输入",
    value: (__VLS_ctx.modal.form.nickname),
    allowClear: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_120));
[modal,];
var __VLS_116;
[];
var __VLS_110;
let __VLS_124;
aCol;
const __VLS_125 = __VLS_asFunctionalComponent1(__VLS_124, new __VLS_124({
    span: "24",
}));
const __VLS_126 = __VLS_125({
    span: "24",
}, ...__VLS_functionalComponentArgsRest(__VLS_125));
const { default: __VLS_129 } = __VLS_127.slots;
let __VLS_130;
aFormItem;
const __VLS_131 = __VLS_asFunctionalComponent1(__VLS_130, new __VLS_130({
    label: "角色",
    name: "role",
}));
const __VLS_132 = __VLS_131({
    label: "角色",
    name: "role",
}, ...__VLS_functionalComponentArgsRest(__VLS_131));
const { default: __VLS_135 } = __VLS_133.slots;
let __VLS_136;
aSelect;
const __VLS_137 = __VLS_asFunctionalComponent1(__VLS_136, new __VLS_136({
    placeholder: "请选择",
    allowClear: true,
    value: (__VLS_ctx.modal.form.role),
}));
const __VLS_138 = __VLS_137({
    placeholder: "请选择",
    allowClear: true,
    value: (__VLS_ctx.modal.form.role),
}, ...__VLS_functionalComponentArgsRest(__VLS_137));
const { default: __VLS_141 } = __VLS_139.slots;
for (const [item] of __VLS_vFor((__VLS_ctx.modal.roleData))) {
    let __VLS_142;
    aSelectOption;
    const __VLS_143 = __VLS_asFunctionalComponent1(__VLS_142, new __VLS_142({
        value: (item.id),
    }));
    const __VLS_144 = __VLS_143({
        value: (item.id),
    }, ...__VLS_functionalComponentArgsRest(__VLS_143));
    const { default: __VLS_147 } = __VLS_145.slots;
    (item.title);
    [modal, modal,];
    var __VLS_145;
    [];
}
[];
var __VLS_139;
[];
var __VLS_133;
[];
var __VLS_127;
let __VLS_148;
aCol;
const __VLS_149 = __VLS_asFunctionalComponent1(__VLS_148, new __VLS_148({
    span: "24",
}));
const __VLS_150 = __VLS_149({
    span: "24",
}, ...__VLS_functionalComponentArgsRest(__VLS_149));
const { default: __VLS_153 } = __VLS_151.slots;
let __VLS_154;
aFormItem;
const __VLS_155 = __VLS_asFunctionalComponent1(__VLS_154, new __VLS_154({
    label: "状态",
    name: "status",
}));
const __VLS_156 = __VLS_155({
    label: "状态",
    name: "status",
}, ...__VLS_functionalComponentArgsRest(__VLS_155));
const { default: __VLS_159 } = __VLS_157.slots;
let __VLS_160;
aSelect;
const __VLS_161 = __VLS_asFunctionalComponent1(__VLS_160, new __VLS_160({
    placeholder: "请选择",
    allowClear: true,
    value: (__VLS_ctx.modal.form.status),
}));
const __VLS_162 = __VLS_161({
    placeholder: "请选择",
    allowClear: true,
    value: (__VLS_ctx.modal.form.status),
}, ...__VLS_functionalComponentArgsRest(__VLS_161));
const { default: __VLS_165 } = __VLS_163.slots;
let __VLS_166;
aSelectOption;
const __VLS_167 = __VLS_asFunctionalComponent1(__VLS_166, new __VLS_166({
    key: "0",
    value: "0",
}));
const __VLS_168 = __VLS_167({
    key: "0",
    value: "0",
}, ...__VLS_functionalComponentArgsRest(__VLS_167));
const { default: __VLS_171 } = __VLS_169.slots;
[modal,];
var __VLS_169;
let __VLS_172;
aSelectOption;
const __VLS_173 = __VLS_asFunctionalComponent1(__VLS_172, new __VLS_172({
    key: "1",
    value: "1",
}));
const __VLS_174 = __VLS_173({
    key: "1",
    value: "1",
}, ...__VLS_functionalComponentArgsRest(__VLS_173));
const { default: __VLS_177 } = __VLS_175.slots;
[];
var __VLS_175;
[];
var __VLS_163;
[];
var __VLS_157;
[];
var __VLS_151;
let __VLS_178;
aCol;
const __VLS_179 = __VLS_asFunctionalComponent1(__VLS_178, new __VLS_178({
    span: "24",
}));
const __VLS_180 = __VLS_179({
    span: "24",
}, ...__VLS_functionalComponentArgsRest(__VLS_179));
const { default: __VLS_183 } = __VLS_181.slots;
let __VLS_184;
aFormItem;
const __VLS_185 = __VLS_asFunctionalComponent1(__VLS_184, new __VLS_184({
    label: "邮箱",
    name: "email",
}));
const __VLS_186 = __VLS_185({
    label: "邮箱",
    name: "email",
}, ...__VLS_functionalComponentArgsRest(__VLS_185));
const { default: __VLS_189 } = __VLS_187.slots;
let __VLS_190;
aInput;
const __VLS_191 = __VLS_asFunctionalComponent1(__VLS_190, new __VLS_190({
    placeholder: "请输入",
    value: (__VLS_ctx.modal.form.email),
    allowClear: true,
}));
const __VLS_192 = __VLS_191({
    placeholder: "请输入",
    value: (__VLS_ctx.modal.form.email),
    allowClear: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_191));
[modal,];
var __VLS_187;
[];
var __VLS_181;
let __VLS_195;
aCol;
const __VLS_196 = __VLS_asFunctionalComponent1(__VLS_195, new __VLS_195({
    span: "24",
}));
const __VLS_197 = __VLS_196({
    span: "24",
}, ...__VLS_functionalComponentArgsRest(__VLS_196));
const { default: __VLS_200 } = __VLS_198.slots;
let __VLS_201;
aFormItem;
const __VLS_202 = __VLS_asFunctionalComponent1(__VLS_201, new __VLS_201({
    label: "手机号",
    name: "mobile",
}));
const __VLS_203 = __VLS_202({
    label: "手机号",
    name: "mobile",
}, ...__VLS_functionalComponentArgsRest(__VLS_202));
const { default: __VLS_206 } = __VLS_204.slots;
let __VLS_207;
aInput;
const __VLS_208 = __VLS_asFunctionalComponent1(__VLS_207, new __VLS_207({
    placeholder: "请输入",
    value: (__VLS_ctx.modal.form.mobile),
    allowClear: true,
}));
const __VLS_209 = __VLS_208({
    placeholder: "请输入",
    value: (__VLS_ctx.modal.form.mobile),
    allowClear: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_208));
[modal,];
var __VLS_204;
[];
var __VLS_198;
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
//# sourceMappingURL=user.vue.js.map