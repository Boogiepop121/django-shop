export default {};
const __VLS_ctx = {};
let __VLS_components;
let __VLS_intrinsics;
let __VLS_directives;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "content-list" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "list-title" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "my-follow-view" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "follow-list flex-view" },
});
;
;
for (const [item] of __VLS_vFor((__VLS_ctx.followData))) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "follow-item-view flex-view" },
    });
    ;
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.img)({
        src: "",
        alt: "",
    });
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "infos flex-view" },
    });
    ;
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({
        ...{ class: "name" },
    });
    ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({});
    [followData,];
}
[];
const __VLS_export = (await import('vue')).defineComponent({
    name: 'FollowView',
    data() {
        return {
            followData: ['', '', '', '', '',]
        };
    }
});
//# sourceMappingURL=follow-view.vue.js.map