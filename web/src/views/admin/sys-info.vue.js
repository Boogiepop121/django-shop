import { sysInfoApi } from '/@/api/admin/overview';
export default {};
const __VLS_ctx = {};
let __VLS_components;
let __VLS_intrinsics;
let __VLS_directives;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "page-view" },
});
;
let __VLS_0;
aSpin;
const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new __VLS_0({
    spinning: (__VLS_ctx.loading),
}));
const __VLS_2 = __VLS_1({
    spinning: (__VLS_ctx.loading),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
const { default: __VLS_5 } = __VLS_3.slots;
let __VLS_6;
aDescriptions;
const __VLS_7 = __VLS_asFunctionalComponent1(__VLS_6, new __VLS_6({
    title: "系统信息",
    bordered: true,
    column: ({ lg: 3, md: 2, sm: 1 }),
}));
const __VLS_8 = __VLS_7({
    title: "系统信息",
    bordered: true,
    column: ({ lg: 3, md: 2, sm: 1 }),
}, ...__VLS_functionalComponentArgsRest(__VLS_7));
const { default: __VLS_11 } = __VLS_9.slots;
let __VLS_12;
aDescriptionsItem;
const __VLS_13 = __VLS_asFunctionalComponent1(__VLS_12, new __VLS_12({
    label: "系统名称",
}));
const __VLS_14 = __VLS_13({
    label: "系统名称",
}, ...__VLS_functionalComponentArgsRest(__VLS_13));
const { default: __VLS_17 } = __VLS_15.slots;
(__VLS_ctx.data.sysName);
[loading, data,];
var __VLS_15;
let __VLS_18;
aDescriptionsItem;
const __VLS_19 = __VLS_asFunctionalComponent1(__VLS_18, new __VLS_18({
    label: "版本信息",
}));
const __VLS_20 = __VLS_19({
    label: "版本信息",
}, ...__VLS_functionalComponentArgsRest(__VLS_19));
const { default: __VLS_23 } = __VLS_21.slots;
(__VLS_ctx.data.versionName);
[data,];
var __VLS_21;
let __VLS_24;
aDescriptionsItem;
const __VLS_25 = __VLS_asFunctionalComponent1(__VLS_24, new __VLS_24({
    label: "操作系统",
}));
const __VLS_26 = __VLS_25({
    label: "操作系统",
}, ...__VLS_functionalComponentArgsRest(__VLS_25));
const { default: __VLS_29 } = __VLS_27.slots;
(__VLS_ctx.data.osName);
[data,];
var __VLS_27;
let __VLS_30;
aDescriptionsItem;
const __VLS_31 = __VLS_asFunctionalComponent1(__VLS_30, new __VLS_30({
    label: "系统平台",
}));
const __VLS_32 = __VLS_31({
    label: "系统平台",
}, ...__VLS_functionalComponentArgsRest(__VLS_31));
const { default: __VLS_35 } = __VLS_33.slots;
(__VLS_ctx.data.pf);
[data,];
var __VLS_33;
let __VLS_36;
aDescriptionsItem;
const __VLS_37 = __VLS_asFunctionalComponent1(__VLS_36, new __VLS_36({
    label: "CPU核数",
}));
const __VLS_38 = __VLS_37({
    label: "CPU核数",
}, ...__VLS_functionalComponentArgsRest(__VLS_37));
const { default: __VLS_41 } = __VLS_39.slots;
(__VLS_ctx.data.cpuCount);
[data,];
var __VLS_39;
let __VLS_42;
aDescriptionsItem;
const __VLS_43 = __VLS_asFunctionalComponent1(__VLS_42, new __VLS_42({
    label: "处理器",
}));
const __VLS_44 = __VLS_43({
    label: "处理器",
}, ...__VLS_functionalComponentArgsRest(__VLS_43));
const { default: __VLS_47 } = __VLS_45.slots;
(__VLS_ctx.data.processor);
[data,];
var __VLS_45;
let __VLS_48;
aDescriptionsItem;
const __VLS_49 = __VLS_asFunctionalComponent1(__VLS_48, new __VLS_48({
    label: "CPU负载",
}));
const __VLS_50 = __VLS_49({
    label: "CPU负载",
}, ...__VLS_functionalComponentArgsRest(__VLS_49));
const { default: __VLS_53 } = __VLS_51.slots;
(__VLS_ctx.data.cpuLoad);
[data,];
var __VLS_51;
let __VLS_54;
aDescriptionsItem;
const __VLS_55 = __VLS_asFunctionalComponent1(__VLS_54, new __VLS_54({
    label: "系统内存",
}));
const __VLS_56 = __VLS_55({
    label: "系统内存",
}, ...__VLS_functionalComponentArgsRest(__VLS_55));
const { default: __VLS_59 } = __VLS_57.slots;
(__VLS_ctx.data.memory);
[data,];
var __VLS_57;
let __VLS_60;
aDescriptionsItem;
const __VLS_61 = __VLS_asFunctionalComponent1(__VLS_60, new __VLS_60({
    label: "内存使用",
}));
const __VLS_62 = __VLS_61({
    label: "内存使用",
}, ...__VLS_functionalComponentArgsRest(__VLS_61));
const { default: __VLS_65 } = __VLS_63.slots;
(__VLS_ctx.data.usedMemory);
[data,];
var __VLS_63;
let __VLS_66;
aDescriptionsItem;
const __VLS_67 = __VLS_asFunctionalComponent1(__VLS_66, new __VLS_66({
    label: "内存利用率",
}));
const __VLS_68 = __VLS_67({
    label: "内存利用率",
}, ...__VLS_functionalComponentArgsRest(__VLS_67));
const { default: __VLS_71 } = __VLS_69.slots;
(__VLS_ctx.data.percentMemory);
[data,];
var __VLS_69;
let __VLS_72;
aDescriptionsItem;
const __VLS_73 = __VLS_asFunctionalComponent1(__VLS_72, new __VLS_72({
    label: "系统语言",
}));
const __VLS_74 = __VLS_73({
    label: "系统语言",
}, ...__VLS_functionalComponentArgsRest(__VLS_73));
const { default: __VLS_77 } = __VLS_75.slots;
(__VLS_ctx.data.sysLan);
[data,];
var __VLS_75;
let __VLS_78;
aDescriptionsItem;
const __VLS_79 = __VLS_asFunctionalComponent1(__VLS_78, new __VLS_78({
    label: "MySQL版本",
}));
const __VLS_80 = __VLS_79({
    label: "MySQL版本",
}, ...__VLS_functionalComponentArgsRest(__VLS_79));
const { default: __VLS_83 } = __VLS_81.slots;
[];
var __VLS_81;
let __VLS_84;
aDescriptionsItem;
const __VLS_85 = __VLS_asFunctionalComponent1(__VLS_84, new __VLS_84({
    label: "Nginx版本",
}));
const __VLS_86 = __VLS_85({
    label: "Nginx版本",
}, ...__VLS_functionalComponentArgsRest(__VLS_85));
const { default: __VLS_89 } = __VLS_87.slots;
[];
var __VLS_87;
let __VLS_90;
aDescriptionsItem;
const __VLS_91 = __VLS_asFunctionalComponent1(__VLS_90, new __VLS_90({
    label: "系统时区",
}));
const __VLS_92 = __VLS_91({
    label: "系统时区",
}, ...__VLS_functionalComponentArgsRest(__VLS_91));
const { default: __VLS_95 } = __VLS_93.slots;
(__VLS_ctx.data.sysZone);
[data,];
var __VLS_93;
[];
var __VLS_9;
[];
var __VLS_3;
[];
const __VLS_export = (await import('vue')).defineComponent({
    data() {
        return {
            loading: false,
            data: {},
        };
    },
    methods: {
        getSysInfo() {
            this.loading = true;
            sysInfoApi().then(res => {
                this.loading = false;
                this.data = res.data;
            });
        }
    },
    mounted() {
        this.getSysInfo();
    }
});
//# sourceMappingURL=sys-info.vue.js.map