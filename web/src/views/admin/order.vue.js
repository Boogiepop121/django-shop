import { message } from 'ant-design-vue';
import { listApi, deleteApi, cancelApi } from '/@/api/admin/order';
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
        title: '商品',
        dataIndex: 'title',
        key: 'title',
        align: 'center',
        customRender: ({ text }) => text ? text.substring(0, 10) + '...' : '--'
    },
    {
        title: '状态',
        dataIndex: 'status',
        key: 'status',
        align: 'center',
        scopedSlots: { customRender: 'status' }
    },
    {
        title: '姓名',
        dataIndex: 'receiver_name',
        key: 'receiver_name',
        align: 'center',
    },
    {
        title: '地址',
        dataIndex: 'receiver_address',
        key: 'receiver_address',
        align: 'center',
    },
    {
        title: '电话',
        dataIndex: 'receiver_phone',
        key: 'receiver_phone',
        align: 'center',
    },
    {
        title: '订单时间',
        dataIndex: 'order_time',
        key: 'order_time',
        align: 'center',
    },
    {
        title: '操作',
        dataIndex: 'action',
        key: 'operation',
        align: 'center',
        fixed: 'right',
        width: 120,
    },
]);
const data = reactive({
    tagList: [],
    loading: false,
    keyword: '',
    selectedRowKeys: [],
    pageSize: 10,
    page: 1,
});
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
        data.tagList = res.data;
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
const confirmCancel = (record) => {
    cancelApi({ id: record.id })
        .then((res) => {
        getDataList();
        message.success('取消成功');
    })
        .catch((err) => {
        message.error(err.msg || '操作失败');
    });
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
const handleAdd = () => {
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
}));
const __VLS_8 = __VLS_7({
    ...{ 'onClick': {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_7));
let __VLS_11;
const __VLS_12 = ({ click: {} },
    { onClick: (__VLS_ctx.handleBatchDelete) });
const { default: __VLS_13 } = __VLS_9.slots;
[handleBatchDelete,];
var __VLS_9;
var __VLS_10;
[];
var __VLS_3;
let __VLS_14;
aTable;
const __VLS_15 = __VLS_asFunctionalComponent1(__VLS_14, new __VLS_14({
    size: "middle",
    rowKey: "id",
    loading: (__VLS_ctx.data.loading),
    columns: (__VLS_ctx.columns),
    dataSource: (__VLS_ctx.data.tagList),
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
const __VLS_16 = __VLS_15({
    size: "middle",
    rowKey: "id",
    loading: (__VLS_ctx.data.loading),
    columns: (__VLS_ctx.columns),
    dataSource: (__VLS_ctx.data.tagList),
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
}, ...__VLS_functionalComponentArgsRest(__VLS_15));
const { default: __VLS_19 } = __VLS_17.slots;
{
    const { bodyCell: __VLS_20 } = __VLS_17.slots;
    const [{ text, record, index, column }] = __VLS_vSlot(__VLS_20);
    if (column.key === 'status') {
        let __VLS_21;
        aTag;
        const __VLS_22 = __VLS_asFunctionalComponent1(__VLS_21, new __VLS_21({
            color: (text === '1' ? '#2db7f5' : '#87d068'),
        }));
        const __VLS_23 = __VLS_22({
            color: (text === '1' ? '#2db7f5' : '#87d068'),
        }, ...__VLS_functionalComponentArgsRest(__VLS_22));
        const { default: __VLS_26 } = __VLS_24.slots;
        (text === '1' ? '待支付' : text === '2' ? '已支付' : '已取消');
        [data, data, data, data, data, columns, rowSelection,];
        var __VLS_24;
    }
    if (column.key === 'operation') {
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
        let __VLS_27;
        aPopconfirm;
        const __VLS_28 = __VLS_asFunctionalComponent1(__VLS_27, new __VLS_27({
            ...{ 'onConfirm': {} },
            title: "确定取消?",
            okText: "是",
            cancelText: "否",
        }));
        const __VLS_29 = __VLS_28({
            ...{ 'onConfirm': {} },
            title: "确定取消?",
            okText: "是",
            cancelText: "否",
        }, ...__VLS_functionalComponentArgsRest(__VLS_28));
        let __VLS_32;
        const __VLS_33 = ({ confirm: {} },
            { onConfirm: (...[$event]) => {
                    if (!(column.key === 'operation'))
                        return;
                    __VLS_ctx.confirmCancel(record);
                    [confirmCancel,];
                } });
        const { default: __VLS_34 } = __VLS_30.slots;
        __VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({});
        [];
        var __VLS_30;
        var __VLS_31;
        let __VLS_35;
        aDivider;
        const __VLS_36 = __VLS_asFunctionalComponent1(__VLS_35, new __VLS_35({
            type: "vertical",
        }));
        const __VLS_37 = __VLS_36({
            type: "vertical",
        }, ...__VLS_functionalComponentArgsRest(__VLS_36));
        let __VLS_40;
        aPopconfirm;
        const __VLS_41 = __VLS_asFunctionalComponent1(__VLS_40, new __VLS_40({
            ...{ 'onConfirm': {} },
            title: "确定删除?",
            okText: "是",
            cancelText: "否",
        }));
        const __VLS_42 = __VLS_41({
            ...{ 'onConfirm': {} },
            title: "确定删除?",
            okText: "是",
            cancelText: "否",
        }, ...__VLS_functionalComponentArgsRest(__VLS_41));
        let __VLS_45;
        const __VLS_46 = ({ confirm: {} },
            { onConfirm: (...[$event]) => {
                    if (!(column.key === 'operation'))
                        return;
                    __VLS_ctx.confirmDelete(record);
                    [confirmDelete,];
                } });
        const { default: __VLS_47 } = __VLS_43.slots;
        __VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({});
        [];
        var __VLS_43;
        var __VLS_44;
    }
    [];
}
[];
var __VLS_17;
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
//# sourceMappingURL=order.vue.js.map