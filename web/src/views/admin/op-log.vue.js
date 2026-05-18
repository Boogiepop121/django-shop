import { listOpLogListApi } from '/@/api/admin/log';
const columns = reactive([
    {
        title: '序号',
        dataIndex: 'index',
        key: 'index',
        align: 'center'
    },
    {
        title: '请求方式',
        dataIndex: 're_method',
        key: 're_method',
        align: 'center'
    },
    {
        title: '请求URL',
        dataIndex: 're_url',
        key: 're_url',
        align: 'center'
    },
    {
        title: '操作IP',
        dataIndex: 're_ip',
        key: 're_ip',
        align: 'center'
    },
    {
        title: '操作时间',
        dataIndex: 're_time',
        key: 're_time',
        align: 'center'
    },
    {
        title: '耗时',
        dataIndex: 'access_time',
        key: 'access_time',
        align: 'center',
        customRender: ({ text, record, index, column }) => text + 'ms',
    }
]);
const data = reactive({
    dataList: [],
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
    listOpLogListApi({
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
const rowSelection = ref({
    onChange: (selectedRowKeys, selectedRows) => {
        console.log(`selectedRowKeys: ${selectedRowKeys}`, 'selectedRows: ', selectedRows);
        data.selectedRowKeys = selectedRowKeys;
    },
});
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
let __VLS_0;
aTable;
const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new __VLS_0({
    size: "middle",
    rowKey: "id",
    loading: (__VLS_ctx.data.loading),
    columns: (__VLS_ctx.columns),
    dataSource: (__VLS_ctx.data.dataList),
    scroll: ({ x: 'max-content' }),
    pagination: ({
        size: 'default',
        current: __VLS_ctx.data.page,
        pageSize: __VLS_ctx.data.pageSize,
        onChange: (current) => (__VLS_ctx.data.page = current),
        showSizeChanger: false,
        showTotal: (total) => `共${total}条数据`,
    }),
}));
const __VLS_2 = __VLS_1({
    size: "middle",
    rowKey: "id",
    loading: (__VLS_ctx.data.loading),
    columns: (__VLS_ctx.columns),
    dataSource: (__VLS_ctx.data.dataList),
    scroll: ({ x: 'max-content' }),
    pagination: ({
        size: 'default',
        current: __VLS_ctx.data.page,
        pageSize: __VLS_ctx.data.pageSize,
        onChange: (current) => (__VLS_ctx.data.page = current),
        showSizeChanger: false,
        showTotal: (total) => `共${total}条数据`,
    }),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
const { default: __VLS_5 } = __VLS_3.slots;
{
    const { bodyCell: __VLS_6 } = __VLS_3.slots;
    const [{ text, record, index, column }] = __VLS_vSlot(__VLS_6);
    if (column.key === 'operation') {
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
            ...{ onClick: (...[$event]) => {
                    if (!(column.key === 'operation'))
                        return;
                    __VLS_ctx.handleEdit(record);
                    [data, data, data, data, data, columns, handleEdit,];
                } },
        });
        let __VLS_7;
        aDivider;
        const __VLS_8 = __VLS_asFunctionalComponent1(__VLS_7, new __VLS_7({
            type: "vertical",
        }));
        const __VLS_9 = __VLS_8({
            type: "vertical",
        }, ...__VLS_functionalComponentArgsRest(__VLS_8));
        let __VLS_12;
        aPopconfirm;
        const __VLS_13 = __VLS_asFunctionalComponent1(__VLS_12, new __VLS_12({
            ...{ 'onConfirm': {} },
            title: "确定删除?",
            okText: "是",
            cancelText: "否",
        }));
        const __VLS_14 = __VLS_13({
            ...{ 'onConfirm': {} },
            title: "确定删除?",
            okText: "是",
            cancelText: "否",
        }, ...__VLS_functionalComponentArgsRest(__VLS_13));
        let __VLS_17;
        const __VLS_18 = ({ confirm: {} },
            { onConfirm: (...[$event]) => {
                    if (!(column.key === 'operation'))
                        return;
                    __VLS_ctx.confirmDelete(record);
                    [confirmDelete,];
                } });
        const { default: __VLS_19 } = __VLS_15.slots;
        __VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
            href: "#",
        });
        [];
        var __VLS_15;
        var __VLS_16;
    }
    [];
}
[];
var __VLS_3;
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
//# sourceMappingURL=op-log.vue.js.map