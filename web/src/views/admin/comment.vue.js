import { message } from 'ant-design-vue';
import { listApi, deleteApi } from '/@/api/admin/comment';
import { BASE_URL } from "/@/store/constants";
const columns = reactive([
    {
        title: '序号',
        dataIndex: 'index',
        key: 'index',
        align: 'center'
    },
    {
        title: '用户',
        dataIndex: 'username',
        key: 'username',
        align: 'center'
    },
    {
        title: '商品名称',
        dataIndex: 'title',
        key: 'title',
        align: 'center'
    },
    {
        title: '评论内容',
        dataIndex: 'content',
        key: 'content',
        align: 'center'
    },
    {
        title: '评论时间',
        dataIndex: 'comment_time',
        key: 'comment_time',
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
        link: undefined,
    },
    rules: {
        link: [{ required: true, message: '请输入', trigger: 'change' }],
    },
});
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
                item.image = BASE_URL + item.image;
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
    if (column.key === 'operation') {
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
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
                    [data, data, data, data, data, columns, rowSelection, confirmDelete,];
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
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
//# sourceMappingURL=comment.vue.js.map