import { ref } from 'vue';
import { listApi } from '/@/api/admin/overview';
let showSpin = ref(true);
const visitChartDiv = ref();
const barChartDiv = ref();
const pieChartDiv = ref();
let visitChart, barChart, pieChart;
let tdata = reactive({
    data: {}
});
onMounted(() => {
    list();
    window.onresize = function () {
        visitChart.resize();
        barChart.resize();
        pieChart.resize();
    };
});
const list = () => {
    listApi({}).then(res => {
        console.log(res.data);
        tdata.data = res.data;
        initCharts();
        initBarChart();
        initPieChart();
        showSpin.value = false;
    }).catch(err => {
        showSpin.value = false;
    });
};
const initCharts = () => {
    let xData = [];
    let uvData = [];
    let pvData = [];
    tdata.data.visit_data.forEach((item, index) => {
        xData.push(item.day);
        uvData.push(item.uv);
        pvData.push(item.pv);
    });
    echarts.init(visitChartDiv.value);
    visitChart = echarts.init(visitChartDiv.value);
    let option = {
        title: {
            text: ''
        },
        tooltip: {
            trigger: 'axis'
        },
        legend: {
            data: ['IP', 'visit'],
            top: '90%',
            left: 'center'
        },
        grid: {
            top: '30px',
            left: '20px',
            right: '20px',
            bottom: '40px',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            axisLabel: {
                textStyle: {
                    color: '#2F4F4F'
                }
            },
            axisLine: {
                lineStyle: {
                    color: '#2F4F4F'
                }
            },
            data: xData
        },
        yAxis: {
            type: 'value',
            axisLine: { show: false },
            axisTick: { show: false },
            splitLine: {
                show: true,
                lineStyle: {
                    color: 'rgba(10, 10, 10, 0.1)',
                    width: 1,
                    type: 'solid'
                }
            }
        },
        series: [
            {
                name: 'IP',
                type: 'line',
                stack: 'Total',
                data: uvData
            },
            {
                name: 'visit',
                type: 'line',
                stack: 'Total',
                data: pvData
            }
        ]
    };
    visitChart.setOption(option);
};
const initBarChart = () => {
    let xData = [];
    let yData = [];
    tdata.data.order_rank_data.forEach((item, index) => {
        xData.push(item.title);
        yData.push(item.count);
    });
    barChart = echarts.init(barChartDiv.value);
    let option = {
        grid: {
            top: '40px',
            left: '40px',
            right: '40px',
            bottom: '40px'
        },
        title: {
            text: '热门商品排名',
            textStyle: {
                color: '#aaa',
                fontStyle: 'normal',
                fontWeight: 'normal',
                fontSize: 18
            },
            x: 'center',
            y: 'top'
        },
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            }
        },
        xAxis: {
            data: xData,
            type: 'category',
            axisLabel: {
                rotate: 30,
                textStyle: {
                    color: '#2F4F4F'
                }
            },
            axisLine: {
                lineStyle: {
                    color: '#2F4F4F'
                }
            }
        },
        yAxis: {
            type: 'value',
            axisLine: { show: false },
            axisTick: { show: false },
            splitLine: {
                show: true,
                lineStyle: {
                    color: 'rgba(10, 10, 10, 0.1)',
                    width: 1,
                    type: 'solid'
                }
            }
        },
        series: [
            {
                data: yData,
                type: 'bar',
                itemStyle: {
                    normal: {
                        color: function (params) {
                            return '#70B0EA';
                        }
                    }
                }
            }
        ]
    };
    barChart.setOption(option);
};
const initPieChart = () => {
    let pieData = [];
    tdata.data.classification_rank_data.forEach((item, index) => {
        pieData.push({ name: item.title, value: item.count });
    });
    pieChart = echarts.init(pieChartDiv.value);
    const option = {
        grid: {
            top: '40px',
            left: '40px',
            right: '40px',
            bottom: '40px'
        },
        title: {
            text: '热门商品分类',
            textStyle: {
                color: '#aaa',
                fontStyle: 'normal',
                fontWeight: 'normal',
                fontSize: 18
            },
            x: 'center',
            y: 'top'
        },
        tooltip: {
            trigger: 'item'
        },
        legend: {
            top: '90%',
            left: 'center'
        },
        series: [
            {
                name: '分类',
                type: 'pie',
                itemStyle: {
                    normal: {
                        color: function (params) {
                            const colorList = ['#70B0EA', '#B3A3DA', '#88DEE2', '#62C4C8', '#58A3A1'];
                            let index = params.dataIndex;
                            if (params.dataIndex >= colorList.length) {
                                index = params.dataIndex - colorList.length;
                            }
                            return colorList[index];
                        }
                    }
                },
                radius: ['40%', '70%'],
                avoidLabelOverlap: false,
                label: {
                    show: false,
                    position: 'center'
                },
                emphasis: {
                    label: {
                        show: true,
                        fontSize: 20,
                        fontWeight: 'bold'
                    }
                },
                labelLine: {
                    show: false
                },
                data: pieData
            }
        ]
    };
    pieChart.setOption(option);
};
const __VLS_ctx = {
    ...{},
    ...{},
};
let __VLS_components;
let __VLS_intrinsics;
let __VLS_directives;
let __VLS_0;
aSpin;
const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new __VLS_0({
    spinning: (__VLS_ctx.showSpin),
}));
const __VLS_2 = __VLS_1({
    spinning: (__VLS_ctx.showSpin),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_5;
const { default: __VLS_6 } = __VLS_3.slots;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "main" },
});
;
let __VLS_7;
aRow;
const __VLS_8 = __VLS_asFunctionalComponent1(__VLS_7, new __VLS_7({
    gutter: ([20, 20]),
}));
const __VLS_9 = __VLS_8({
    gutter: ([20, 20]),
}, ...__VLS_functionalComponentArgsRest(__VLS_8));
const { default: __VLS_12 } = __VLS_10.slots;
let __VLS_13;
aCol;
const __VLS_14 = __VLS_asFunctionalComponent1(__VLS_13, new __VLS_13({
    sm: (24),
    md: (12),
    lg: (6),
}));
const __VLS_15 = __VLS_14({
    sm: (24),
    md: (12),
    lg: (6),
}, ...__VLS_functionalComponentArgsRest(__VLS_14));
const { default: __VLS_18 } = __VLS_16.slots;
let __VLS_19;
aCard;
const __VLS_20 = __VLS_asFunctionalComponent1(__VLS_19, new __VLS_19({
    size: "small",
    title: "商品总数",
}));
const __VLS_21 = __VLS_20({
    size: "small",
    title: "商品总数",
}, ...__VLS_functionalComponentArgsRest(__VLS_20));
const { default: __VLS_24 } = __VLS_22.slots;
{
    const { extra: __VLS_25 } = __VLS_22.slots;
    let __VLS_26;
    aTag;
    const __VLS_27 = __VLS_asFunctionalComponent1(__VLS_26, new __VLS_26({
        color: "blue",
        slot: "extra",
    }));
    const __VLS_28 = __VLS_27({
        color: "blue",
        slot: "extra",
    }, ...__VLS_functionalComponentArgsRest(__VLS_27));
    const { default: __VLS_31 } = __VLS_29.slots;
    [showSpin,];
    var __VLS_29;
    [];
}
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "box" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "box-top" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "box-value" },
});
;
(__VLS_ctx.tdata.data.thing_count);
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "v-e" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "box-bottom" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
(__VLS_ctx.tdata.data.thing_week_count);
[tdata, tdata,];
var __VLS_22;
[];
var __VLS_16;
let __VLS_32;
aCol;
const __VLS_33 = __VLS_asFunctionalComponent1(__VLS_32, new __VLS_32({
    sm: (24),
    md: (12),
    lg: (6),
}));
const __VLS_34 = __VLS_33({
    sm: (24),
    md: (12),
    lg: (6),
}, ...__VLS_functionalComponentArgsRest(__VLS_33));
const { default: __VLS_37 } = __VLS_35.slots;
let __VLS_38;
aCard;
const __VLS_39 = __VLS_asFunctionalComponent1(__VLS_38, new __VLS_38({
    size: "small",
    title: "未付订单",
}));
const __VLS_40 = __VLS_39({
    size: "small",
    title: "未付订单",
}, ...__VLS_functionalComponentArgsRest(__VLS_39));
const { default: __VLS_43 } = __VLS_41.slots;
{
    const { extra: __VLS_44 } = __VLS_41.slots;
    let __VLS_45;
    aTag;
    const __VLS_46 = __VLS_asFunctionalComponent1(__VLS_45, new __VLS_45({
        color: "green",
    }));
    const __VLS_47 = __VLS_46({
        color: "green",
    }, ...__VLS_functionalComponentArgsRest(__VLS_46));
    const { default: __VLS_50 } = __VLS_48.slots;
    [];
    var __VLS_48;
    [];
}
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "box" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "box-top" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "box-value" },
});
;
(__VLS_ctx.tdata.data.order_not_pay_count);
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "v-e" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "box-bottom" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
(__VLS_ctx.tdata.data.order_not_pay_p_count);
[tdata, tdata,];
var __VLS_41;
[];
var __VLS_35;
let __VLS_51;
aCol;
const __VLS_52 = __VLS_asFunctionalComponent1(__VLS_51, new __VLS_51({
    sm: (24),
    md: (12),
    lg: (6),
}));
const __VLS_53 = __VLS_52({
    sm: (24),
    md: (12),
    lg: (6),
}, ...__VLS_functionalComponentArgsRest(__VLS_52));
const { default: __VLS_56 } = __VLS_54.slots;
let __VLS_57;
aCard;
const __VLS_58 = __VLS_asFunctionalComponent1(__VLS_57, new __VLS_57({
    size: "small",
    title: "已付订单",
}));
const __VLS_59 = __VLS_58({
    size: "small",
    title: "已付订单",
}, ...__VLS_functionalComponentArgsRest(__VLS_58));
const { default: __VLS_62 } = __VLS_60.slots;
{
    const { extra: __VLS_63 } = __VLS_60.slots;
    let __VLS_64;
    aTag;
    const __VLS_65 = __VLS_asFunctionalComponent1(__VLS_64, new __VLS_64({
        color: "blue",
        slot: "extra",
    }));
    const __VLS_66 = __VLS_65({
        color: "blue",
        slot: "extra",
    }, ...__VLS_functionalComponentArgsRest(__VLS_65));
    const { default: __VLS_69 } = __VLS_67.slots;
    [];
    var __VLS_67;
    [];
}
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "box" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "box-top" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "box-value" },
});
;
(__VLS_ctx.tdata.data.order_payed_count);
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "v-e" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "box-bottom" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
(__VLS_ctx.tdata.data.order_payed_p_count);
[tdata, tdata,];
var __VLS_60;
[];
var __VLS_54;
let __VLS_70;
aCol;
const __VLS_71 = __VLS_asFunctionalComponent1(__VLS_70, new __VLS_70({
    sm: (24),
    md: (12),
    lg: (6),
}));
const __VLS_72 = __VLS_71({
    sm: (24),
    md: (12),
    lg: (6),
}, ...__VLS_functionalComponentArgsRest(__VLS_71));
const { default: __VLS_75 } = __VLS_73.slots;
let __VLS_76;
aCard;
const __VLS_77 = __VLS_asFunctionalComponent1(__VLS_76, new __VLS_76({
    size: "small",
    title: "取消订单",
}));
const __VLS_78 = __VLS_77({
    size: "small",
    title: "取消订单",
}, ...__VLS_functionalComponentArgsRest(__VLS_77));
const { default: __VLS_81 } = __VLS_79.slots;
{
    const { extra: __VLS_82 } = __VLS_79.slots;
    let __VLS_83;
    aTag;
    const __VLS_84 = __VLS_asFunctionalComponent1(__VLS_83, new __VLS_83({
        color: "green",
        slot: "extra",
    }));
    const __VLS_85 = __VLS_84({
        color: "green",
        slot: "extra",
    }, ...__VLS_functionalComponentArgsRest(__VLS_84));
    const { default: __VLS_88 } = __VLS_86.slots;
    [];
    var __VLS_86;
    [];
}
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "box" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "box-top" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "box-value" },
});
;
(__VLS_ctx.tdata.data.order_cancel_count);
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "v-e" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "box-bottom" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
(__VLS_ctx.tdata.data.order_cancel_p_count);
[tdata, tdata,];
var __VLS_79;
[];
var __VLS_73;
[];
var __VLS_10;
let __VLS_89;
aCard;
const __VLS_90 = __VLS_asFunctionalComponent1(__VLS_89, new __VLS_89({
    title: "最近一周访问量",
}));
const __VLS_91 = __VLS_90({
    title: "最近一周访问量",
}, ...__VLS_functionalComponentArgsRest(__VLS_90));
const { default: __VLS_94 } = __VLS_92.slots;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ style: {} },
    ref: "visitChartDiv",
});
[];
var __VLS_92;
let __VLS_95;
aRow;
const __VLS_96 = __VLS_asFunctionalComponent1(__VLS_95, new __VLS_95({
    gutter: ([20, 20]),
}));
const __VLS_97 = __VLS_96({
    gutter: ([20, 20]),
}, ...__VLS_functionalComponentArgsRest(__VLS_96));
const { default: __VLS_100 } = __VLS_98.slots;
let __VLS_101;
aCol;
const __VLS_102 = __VLS_asFunctionalComponent1(__VLS_101, new __VLS_101({
    sm: (24),
    md: (24),
    lg: (12),
}));
const __VLS_103 = __VLS_102({
    sm: (24),
    md: (24),
    lg: (12),
}, ...__VLS_functionalComponentArgsRest(__VLS_102));
const { default: __VLS_106 } = __VLS_104.slots;
let __VLS_107;
aCard;
const __VLS_108 = __VLS_asFunctionalComponent1(__VLS_107, new __VLS_107({
    title: "热门商品排名",
    ...{ style: {} },
}));
const __VLS_109 = __VLS_108({
    title: "热门商品排名",
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_108));
const { default: __VLS_112 } = __VLS_110.slots;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ style: {} },
    ref: "barChartDiv",
});
[];
var __VLS_110;
[];
var __VLS_104;
let __VLS_113;
aCol;
const __VLS_114 = __VLS_asFunctionalComponent1(__VLS_113, new __VLS_113({
    sm: (24),
    md: (24),
    lg: (12),
}));
const __VLS_115 = __VLS_114({
    sm: (24),
    md: (24),
    lg: (12),
}, ...__VLS_functionalComponentArgsRest(__VLS_114));
const { default: __VLS_118 } = __VLS_116.slots;
let __VLS_119;
aCard;
const __VLS_120 = __VLS_asFunctionalComponent1(__VLS_119, new __VLS_119({
    title: "热门分类比例",
    ...{ style: {} },
}));
const __VLS_121 = __VLS_120({
    title: "热门分类比例",
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_120));
const { default: __VLS_124 } = __VLS_122.slots;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ style: {} },
    ref: "pieChartDiv",
});
[];
var __VLS_122;
[];
var __VLS_116;
[];
var __VLS_98;
[];
var __VLS_3;
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
//# sourceMappingURL=overview.vue.js.map