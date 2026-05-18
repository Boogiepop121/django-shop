import { useRouter, useRoute } from 'vue-router';
import logo from '/@/assets/images/k-logo.png';
import { ref } from 'vue';
import { useUserStore } from "/@/store";
const userStore = useUserStore();
const selectedKeys = ref([]);
const collapsed = ref(false);
const router = useRouter();
const route = useRoute();
const handleClick = ({ item, key, keyPath }) => {
    console.log('点击路由===>', key);
    router.push({
        name: key,
    });
};
const handlePreview = () => {
    let text = router.resolve({ name: 'index' });
    window.open(text.href, '_blank');
};
onMounted(() => {
    console.log('当前路由===>', route.name);
    selectedKeys.value = [route.name];
});
const handleLogout = () => {
    userStore.adminLogout().then(res => {
        router.push({ name: 'adminLogin' });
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
let __VLS_0;
aLayout;
const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new __VLS_0({
    id: "components-layout-demo-custom-trigger",
}));
const __VLS_2 = __VLS_1({
    id: "components-layout-demo-custom-trigger",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_5;
const { default: __VLS_6 } = __VLS_3.slots;
let __VLS_7;
aLayoutHeader;
const __VLS_8 = __VLS_asFunctionalComponent1(__VLS_7, new __VLS_7({
    ...{ style: {} },
}));
const __VLS_9 = __VLS_8({
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_8));
const { default: __VLS_12 } = __VLS_10.slots;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "header" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.img)({
    ...{ class: "header-logo" },
    src: (__VLS_ctx.logo),
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "header-title" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "empty" },
});
;
let __VLS_13;
aButton;
const __VLS_14 = __VLS_asFunctionalComponent1(__VLS_13, new __VLS_13({
    ...{ 'onClick': {} },
    ...{ style: {} },
}));
const __VLS_15 = __VLS_14({
    ...{ 'onClick': {} },
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_14));
let __VLS_18;
const __VLS_19 = ({ click: {} },
    { onClick: (__VLS_ctx.handlePreview) });
const { default: __VLS_20 } = __VLS_16.slots;
[logo, handlePreview,];
var __VLS_16;
var __VLS_17;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
(__VLS_ctx.userStore.admin_user_name);
__VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
    ...{ onClick: (__VLS_ctx.handleLogout) },
    ...{ class: "header-quit" },
});
;
[userStore, handleLogout,];
var __VLS_10;
let __VLS_21;
aLayout;
const __VLS_22 = __VLS_asFunctionalComponent1(__VLS_21, new __VLS_21({}));
const __VLS_23 = __VLS_22({}, ...__VLS_functionalComponentArgsRest(__VLS_22));
const { default: __VLS_26 } = __VLS_24.slots;
let __VLS_27;
aLayoutSider;
const __VLS_28 = __VLS_asFunctionalComponent1(__VLS_27, new __VLS_27({
    modelValue: (__VLS_ctx.collapsed),
    collapsible: true,
}));
const __VLS_29 = __VLS_28({
    modelValue: (__VLS_ctx.collapsed),
    collapsible: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_28));
const { default: __VLS_32 } = __VLS_30.slots;
let __VLS_33;
aMenu;
const __VLS_34 = __VLS_asFunctionalComponent1(__VLS_33, new __VLS_33({
    ...{ 'onClick': {} },
    ...{ style: {} },
    selectedKeys: (__VLS_ctx.selectedKeys),
    theme: "dark",
    mode: "inline",
}));
const __VLS_35 = __VLS_34({
    ...{ 'onClick': {} },
    ...{ style: {} },
    selectedKeys: (__VLS_ctx.selectedKeys),
    theme: "dark",
    mode: "inline",
}, ...__VLS_functionalComponentArgsRest(__VLS_34));
let __VLS_38;
const __VLS_39 = ({ click: {} },
    { onClick: (__VLS_ctx.handleClick) });
const { default: __VLS_40 } = __VLS_36.slots;
let __VLS_41;
aMenuItem;
const __VLS_42 = __VLS_asFunctionalComponent1(__VLS_41, new __VLS_41({
    key: "overview",
}));
const __VLS_43 = __VLS_42({
    key: "overview",
}, ...__VLS_functionalComponentArgsRest(__VLS_42));
const { default: __VLS_46 } = __VLS_44.slots;
let __VLS_47;
homeOutlined;
const __VLS_48 = __VLS_asFunctionalComponent1(__VLS_47, new __VLS_47({}));
const __VLS_49 = __VLS_48({}, ...__VLS_functionalComponentArgsRest(__VLS_48));
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
[collapsed, selectedKeys, handleClick,];
var __VLS_44;
let __VLS_52;
aMenuItem;
const __VLS_53 = __VLS_asFunctionalComponent1(__VLS_52, new __VLS_52({
    key: "user",
}));
const __VLS_54 = __VLS_53({
    key: "user",
}, ...__VLS_functionalComponentArgsRest(__VLS_53));
const { default: __VLS_57 } = __VLS_55.slots;
let __VLS_58;
userOutlined;
const __VLS_59 = __VLS_asFunctionalComponent1(__VLS_58, new __VLS_58({}));
const __VLS_60 = __VLS_59({}, ...__VLS_functionalComponentArgsRest(__VLS_59));
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
[];
var __VLS_55;
let __VLS_63;
aMenuItem;
const __VLS_64 = __VLS_asFunctionalComponent1(__VLS_63, new __VLS_63({
    key: "classification",
}));
const __VLS_65 = __VLS_64({
    key: "classification",
}, ...__VLS_functionalComponentArgsRest(__VLS_64));
const { default: __VLS_68 } = __VLS_66.slots;
let __VLS_69;
layoutOutlined;
const __VLS_70 = __VLS_asFunctionalComponent1(__VLS_69, new __VLS_69({}));
const __VLS_71 = __VLS_70({}, ...__VLS_functionalComponentArgsRest(__VLS_70));
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
[];
var __VLS_66;
let __VLS_74;
aMenuItem;
const __VLS_75 = __VLS_asFunctionalComponent1(__VLS_74, new __VLS_74({
    key: "tag",
}));
const __VLS_76 = __VLS_75({
    key: "tag",
}, ...__VLS_functionalComponentArgsRest(__VLS_75));
const { default: __VLS_79 } = __VLS_77.slots;
let __VLS_80;
tagOutlined;
const __VLS_81 = __VLS_asFunctionalComponent1(__VLS_80, new __VLS_80({}));
const __VLS_82 = __VLS_81({}, ...__VLS_functionalComponentArgsRest(__VLS_81));
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
[];
var __VLS_77;
let __VLS_85;
aMenuItem;
const __VLS_86 = __VLS_asFunctionalComponent1(__VLS_85, new __VLS_85({
    key: "order",
}));
const __VLS_87 = __VLS_86({
    key: "order",
}, ...__VLS_functionalComponentArgsRest(__VLS_86));
const { default: __VLS_90 } = __VLS_88.slots;
let __VLS_91;
dollarOutlined;
const __VLS_92 = __VLS_asFunctionalComponent1(__VLS_91, new __VLS_91({}));
const __VLS_93 = __VLS_92({}, ...__VLS_functionalComponentArgsRest(__VLS_92));
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
[];
var __VLS_88;
let __VLS_96;
aMenuItem;
const __VLS_97 = __VLS_asFunctionalComponent1(__VLS_96, new __VLS_96({
    key: "thing",
}));
const __VLS_98 = __VLS_97({
    key: "thing",
}, ...__VLS_functionalComponentArgsRest(__VLS_97));
const { default: __VLS_101 } = __VLS_99.slots;
let __VLS_102;
databaseOutlined;
const __VLS_103 = __VLS_asFunctionalComponent1(__VLS_102, new __VLS_102({}));
const __VLS_104 = __VLS_103({}, ...__VLS_functionalComponentArgsRest(__VLS_103));
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
[];
var __VLS_99;
let __VLS_107;
aMenuItem;
const __VLS_108 = __VLS_asFunctionalComponent1(__VLS_107, new __VLS_107({
    key: "comment",
}));
const __VLS_109 = __VLS_108({
    key: "comment",
}, ...__VLS_functionalComponentArgsRest(__VLS_108));
const { default: __VLS_112 } = __VLS_110.slots;
let __VLS_113;
commentOutlined;
const __VLS_114 = __VLS_asFunctionalComponent1(__VLS_113, new __VLS_113({}));
const __VLS_115 = __VLS_114({}, ...__VLS_functionalComponentArgsRest(__VLS_114));
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
[];
var __VLS_110;
let __VLS_118;
aSubMenu;
const __VLS_119 = __VLS_asFunctionalComponent1(__VLS_118, new __VLS_118({}));
const __VLS_120 = __VLS_119({}, ...__VLS_functionalComponentArgsRest(__VLS_119));
const { default: __VLS_123 } = __VLS_121.slots;
{
    const { icon: __VLS_124 } = __VLS_121.slots;
    let __VLS_125;
    folderOutlined;
    const __VLS_126 = __VLS_asFunctionalComponent1(__VLS_125, new __VLS_125({}));
    const __VLS_127 = __VLS_126({}, ...__VLS_functionalComponentArgsRest(__VLS_126));
    [];
}
{
    const { title: __VLS_130 } = __VLS_121.slots;
    [];
}
let __VLS_131;
aMenuItem;
const __VLS_132 = __VLS_asFunctionalComponent1(__VLS_131, new __VLS_131({
    key: "ad",
}));
const __VLS_133 = __VLS_132({
    key: "ad",
}, ...__VLS_functionalComponentArgsRest(__VLS_132));
const { default: __VLS_136 } = __VLS_134.slots;
let __VLS_137;
appstoreOutlined;
const __VLS_138 = __VLS_asFunctionalComponent1(__VLS_137, new __VLS_137({}));
const __VLS_139 = __VLS_138({}, ...__VLS_functionalComponentArgsRest(__VLS_138));
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
[];
var __VLS_134;
let __VLS_142;
aMenuItem;
const __VLS_143 = __VLS_asFunctionalComponent1(__VLS_142, new __VLS_142({
    key: "notice",
}));
const __VLS_144 = __VLS_143({
    key: "notice",
}, ...__VLS_functionalComponentArgsRest(__VLS_143));
const { default: __VLS_147 } = __VLS_145.slots;
let __VLS_148;
appstoreOutlined;
const __VLS_149 = __VLS_asFunctionalComponent1(__VLS_148, new __VLS_148({}));
const __VLS_150 = __VLS_149({}, ...__VLS_functionalComponentArgsRest(__VLS_149));
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
[];
var __VLS_145;
[];
var __VLS_121;
let __VLS_153;
aSubMenu;
const __VLS_154 = __VLS_asFunctionalComponent1(__VLS_153, new __VLS_153({}));
const __VLS_155 = __VLS_154({}, ...__VLS_functionalComponentArgsRest(__VLS_154));
const { default: __VLS_158 } = __VLS_156.slots;
{
    const { icon: __VLS_159 } = __VLS_156.slots;
    let __VLS_160;
    folderOutlined;
    const __VLS_161 = __VLS_asFunctionalComponent1(__VLS_160, new __VLS_160({}));
    const __VLS_162 = __VLS_161({}, ...__VLS_functionalComponentArgsRest(__VLS_161));
    [];
}
{
    const { title: __VLS_165 } = __VLS_156.slots;
    [];
}
let __VLS_166;
aMenuItem;
const __VLS_167 = __VLS_asFunctionalComponent1(__VLS_166, new __VLS_166({
    key: "loginLog",
}));
const __VLS_168 = __VLS_167({
    key: "loginLog",
}, ...__VLS_functionalComponentArgsRest(__VLS_167));
const { default: __VLS_171 } = __VLS_169.slots;
let __VLS_172;
appstoreOutlined;
const __VLS_173 = __VLS_asFunctionalComponent1(__VLS_172, new __VLS_172({}));
const __VLS_174 = __VLS_173({}, ...__VLS_functionalComponentArgsRest(__VLS_173));
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
[];
var __VLS_169;
let __VLS_177;
aMenuItem;
const __VLS_178 = __VLS_asFunctionalComponent1(__VLS_177, new __VLS_177({
    key: "opLog",
}));
const __VLS_179 = __VLS_178({
    key: "opLog",
}, ...__VLS_functionalComponentArgsRest(__VLS_178));
const { default: __VLS_182 } = __VLS_180.slots;
let __VLS_183;
appstoreOutlined;
const __VLS_184 = __VLS_asFunctionalComponent1(__VLS_183, new __VLS_183({}));
const __VLS_185 = __VLS_184({}, ...__VLS_functionalComponentArgsRest(__VLS_184));
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
[];
var __VLS_180;
let __VLS_188;
aMenuItem;
const __VLS_189 = __VLS_asFunctionalComponent1(__VLS_188, new __VLS_188({
    key: "errorLog",
}));
const __VLS_190 = __VLS_189({
    key: "errorLog",
}, ...__VLS_functionalComponentArgsRest(__VLS_189));
const { default: __VLS_193 } = __VLS_191.slots;
let __VLS_194;
appstoreOutlined;
const __VLS_195 = __VLS_asFunctionalComponent1(__VLS_194, new __VLS_194({}));
const __VLS_196 = __VLS_195({}, ...__VLS_functionalComponentArgsRest(__VLS_195));
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
[];
var __VLS_191;
[];
var __VLS_156;
let __VLS_199;
aSubMenu;
const __VLS_200 = __VLS_asFunctionalComponent1(__VLS_199, new __VLS_199({}));
const __VLS_201 = __VLS_200({}, ...__VLS_functionalComponentArgsRest(__VLS_200));
const { default: __VLS_204 } = __VLS_202.slots;
{
    const { icon: __VLS_205 } = __VLS_202.slots;
    let __VLS_206;
    folderOutlined;
    const __VLS_207 = __VLS_asFunctionalComponent1(__VLS_206, new __VLS_206({}));
    const __VLS_208 = __VLS_207({}, ...__VLS_functionalComponentArgsRest(__VLS_207));
    [];
}
{
    const { title: __VLS_211 } = __VLS_202.slots;
    [];
}
let __VLS_212;
aMenuItem;
const __VLS_213 = __VLS_asFunctionalComponent1(__VLS_212, new __VLS_212({
    key: "adminModules",
}));
const __VLS_214 = __VLS_213({
    key: "adminModules",
}, ...__VLS_functionalComponentArgsRest(__VLS_213));
const { default: __VLS_217 } = __VLS_215.slots;
let __VLS_218;
appstoreOutlined;
const __VLS_219 = __VLS_asFunctionalComponent1(__VLS_218, new __VLS_218({}));
const __VLS_220 = __VLS_219({}, ...__VLS_functionalComponentArgsRest(__VLS_219));
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
[];
var __VLS_215;
[];
var __VLS_202;
let __VLS_223;
aMenuItem;
const __VLS_224 = __VLS_asFunctionalComponent1(__VLS_223, new __VLS_223({
    key: "sysInfo",
}));
const __VLS_225 = __VLS_224({
    key: "sysInfo",
}, ...__VLS_functionalComponentArgsRest(__VLS_224));
const { default: __VLS_228 } = __VLS_226.slots;
let __VLS_229;
infoCircleOutlined;
const __VLS_230 = __VLS_asFunctionalComponent1(__VLS_229, new __VLS_229({}));
const __VLS_231 = __VLS_230({}, ...__VLS_functionalComponentArgsRest(__VLS_230));
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
[];
var __VLS_226;
[];
var __VLS_36;
var __VLS_37;
[];
var __VLS_30;
let __VLS_234;
aLayoutContent;
const __VLS_235 = __VLS_asFunctionalComponent1(__VLS_234, new __VLS_234({
    ...{ style: ({ margin: '16px 16px', minHeight: '200px' }) },
}));
const __VLS_236 = __VLS_235({
    ...{ style: ({ margin: '16px 16px', minHeight: '200px' }) },
}, ...__VLS_functionalComponentArgsRest(__VLS_235));
const { default: __VLS_239 } = __VLS_237.slots;
let __VLS_240;
routerView;
const __VLS_241 = __VLS_asFunctionalComponent1(__VLS_240, new __VLS_240({}));
const __VLS_242 = __VLS_241({}, ...__VLS_functionalComponentArgsRest(__VLS_241));
[];
var __VLS_237;
[];
var __VLS_24;
[];
var __VLS_3;
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
//# sourceMappingURL=main.vue.js.map