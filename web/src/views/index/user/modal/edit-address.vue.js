import { createApi, updateApi } from '/@/api/index/address';
export default {};
const __VLS_ctx = {};
let __VLS_components;
let __VLS_intrinsics;
let __VLS_directives;
let __VLS_0;
aFormModel;
const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new __VLS_0({
    ref: "myform",
    model: (__VLS_ctx.form),
    rules: (__VLS_ctx.rules),
}));
const __VLS_2 = __VLS_1({
    ref: "myform",
    model: (__VLS_ctx.form),
    rules: (__VLS_ctx.rules),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_5;
const { default: __VLS_7 } = __VLS_3.slots;
let __VLS_8;
aRow;
const __VLS_9 = __VLS_asFunctionalComponent1(__VLS_8, new __VLS_8({
    gutter: (24),
}));
const __VLS_10 = __VLS_9({
    gutter: (24),
}, ...__VLS_functionalComponentArgsRest(__VLS_9));
const { default: __VLS_13 } = __VLS_11.slots;
let __VLS_14;
aCol;
const __VLS_15 = __VLS_asFunctionalComponent1(__VLS_14, new __VLS_14({
    span: "24",
}));
const __VLS_16 = __VLS_15({
    span: "24",
}, ...__VLS_functionalComponentArgsRest(__VLS_15));
const { default: __VLS_19 } = __VLS_17.slots;
let __VLS_20;
aFormModelItem;
const __VLS_21 = __VLS_asFunctionalComponent1(__VLS_20, new __VLS_20({
    label: "姓名",
    prop: "name",
}));
const __VLS_22 = __VLS_21({
    label: "姓名",
    prop: "name",
}, ...__VLS_functionalComponentArgsRest(__VLS_21));
const { default: __VLS_25 } = __VLS_23.slots;
let __VLS_26;
aInput;
const __VLS_27 = __VLS_asFunctionalComponent1(__VLS_26, new __VLS_26({
    placeholder: "请输入",
    modelValue: (__VLS_ctx.form.name),
}));
const __VLS_28 = __VLS_27({
    placeholder: "请输入",
    modelValue: (__VLS_ctx.form.name),
}, ...__VLS_functionalComponentArgsRest(__VLS_27));
[form, form, rules,];
var __VLS_23;
[];
var __VLS_17;
[];
var __VLS_11;
let __VLS_31;
aRow;
const __VLS_32 = __VLS_asFunctionalComponent1(__VLS_31, new __VLS_31({
    gutter: (24),
}));
const __VLS_33 = __VLS_32({
    gutter: (24),
}, ...__VLS_functionalComponentArgsRest(__VLS_32));
const { default: __VLS_36 } = __VLS_34.slots;
let __VLS_37;
aCol;
const __VLS_38 = __VLS_asFunctionalComponent1(__VLS_37, new __VLS_37({
    span: "24",
}));
const __VLS_39 = __VLS_38({
    span: "24",
}, ...__VLS_functionalComponentArgsRest(__VLS_38));
const { default: __VLS_42 } = __VLS_40.slots;
let __VLS_43;
aFormModelItem;
const __VLS_44 = __VLS_asFunctionalComponent1(__VLS_43, new __VLS_43({
    label: "电话号码",
    prop: "mobile",
}));
const __VLS_45 = __VLS_44({
    label: "电话号码",
    prop: "mobile",
}, ...__VLS_functionalComponentArgsRest(__VLS_44));
const { default: __VLS_48 } = __VLS_46.slots;
let __VLS_49;
aInput;
const __VLS_50 = __VLS_asFunctionalComponent1(__VLS_49, new __VLS_49({
    placeholder: "请输入",
    modelValue: (__VLS_ctx.form.mobile),
}));
const __VLS_51 = __VLS_50({
    placeholder: "请输入",
    modelValue: (__VLS_ctx.form.mobile),
}, ...__VLS_functionalComponentArgsRest(__VLS_50));
[form,];
var __VLS_46;
[];
var __VLS_40;
[];
var __VLS_34;
let __VLS_54;
aRow;
const __VLS_55 = __VLS_asFunctionalComponent1(__VLS_54, new __VLS_54({
    gutter: (24),
}));
const __VLS_56 = __VLS_55({
    gutter: (24),
}, ...__VLS_functionalComponentArgsRest(__VLS_55));
const { default: __VLS_59 } = __VLS_57.slots;
let __VLS_60;
aCol;
const __VLS_61 = __VLS_asFunctionalComponent1(__VLS_60, new __VLS_60({
    span: "24",
}));
const __VLS_62 = __VLS_61({
    span: "24",
}, ...__VLS_functionalComponentArgsRest(__VLS_61));
const { default: __VLS_65 } = __VLS_63.slots;
let __VLS_66;
aFormModelItem;
const __VLS_67 = __VLS_asFunctionalComponent1(__VLS_66, new __VLS_66({
    label: "送货地址",
    prop: "desc",
}));
const __VLS_68 = __VLS_67({
    label: "送货地址",
    prop: "desc",
}, ...__VLS_functionalComponentArgsRest(__VLS_67));
const { default: __VLS_71 } = __VLS_69.slots;
let __VLS_72;
aInput;
const __VLS_73 = __VLS_asFunctionalComponent1(__VLS_72, new __VLS_72({
    placeholder: "请输入",
    modelValue: (__VLS_ctx.form.desc),
}));
const __VLS_74 = __VLS_73({
    placeholder: "请输入",
    modelValue: (__VLS_ctx.form.desc),
}, ...__VLS_functionalComponentArgsRest(__VLS_73));
[form,];
var __VLS_69;
[];
var __VLS_63;
[];
var __VLS_57;
let __VLS_77;
aRow;
const __VLS_78 = __VLS_asFunctionalComponent1(__VLS_77, new __VLS_77({
    gutter: (24),
}));
const __VLS_79 = __VLS_78({
    gutter: (24),
}, ...__VLS_functionalComponentArgsRest(__VLS_78));
const { default: __VLS_82 } = __VLS_80.slots;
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
aFormModelItem;
const __VLS_90 = __VLS_asFunctionalComponent1(__VLS_89, new __VLS_89({
    label: "默认地址",
}));
const __VLS_91 = __VLS_90({
    label: "默认地址",
}, ...__VLS_functionalComponentArgsRest(__VLS_90));
const { default: __VLS_94 } = __VLS_92.slots;
let __VLS_95;
aSwitch;
const __VLS_96 = __VLS_asFunctionalComponent1(__VLS_95, new __VLS_95({
    modelValue: (__VLS_ctx.form.default),
}));
const __VLS_97 = __VLS_96({
    modelValue: (__VLS_ctx.form.default),
}, ...__VLS_functionalComponentArgsRest(__VLS_96));
[form,];
var __VLS_92;
[];
var __VLS_86;
[];
var __VLS_80;
[];
var __VLS_3;
var __VLS_6 = __VLS_5;
[];
const __VLS_export = (await import('vue')).defineComponent({
    name: 'EditAddress',
    props: {
        modifyFlag: {
            type: Boolean,
            default: () => false
        },
        address: {
            type: Object,
            default: () => { }
        }
    },
    data() {
        return {
            form: {
                name: undefined,
                mobile: undefined,
                desc: undefined,
                default: undefined
            }
        };
    },
    created() {
        if (this.modifyFlag) {
            this.form = this.address;
        }
    },
    methods: {
        onOk() {
            return new Promise((resolve, reject) => {
                console.log(this.form);
                const formData = new FormData();
                formData.append('user', this.$store.state.user.userId);
                formData.append('default', this.form.default ? this.form.default : false);
                if (this.form.name) {
                    formData.append('name', this.form.name);
                }
                if (this.form.mobile) {
                    formData.append('mobile', this.form.mobile);
                }
                if (this.form.desc) {
                    formData.append('desc', this.form.desc);
                }
                this.$refs.myform.validate(valid => {
                    if (valid) {
                        if (this.modifyFlag) {
                            updateApi({
                                id: this.address.id
                            }, formData).then(res => {
                                console.log(res);
                                resolve(true);
                            }).catch(err => {
                                this.$message.error(err.msg || '更新失败');
                                reject(new Error('更新失败'));
                            });
                        }
                        else {
                            createApi(formData).then(res => {
                                console.log(res);
                                resolve(true);
                            }).catch(err => {
                                this.$message.error(err.msg || '新建失败');
                                reject(new Error('新建失败'));
                            });
                        }
                    }
                });
            });
        }
    }
});
//# sourceMappingURL=edit-address.vue.js.map