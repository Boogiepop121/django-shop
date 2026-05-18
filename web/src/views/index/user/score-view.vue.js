import { detailApi } from '/@/api/index/user';
import { useUserStore } from "/@/store";
const router = useRouter();
const userStore = useUserStore();
let score = ref(0);
onMounted(() => {
    getUserInfo();
});
const getUserInfo = () => {
    let userId = userStore.user_id;
    detailApi({ id: userId }).then(res => {
        if (res.data) {
            score.value = res.data.score;
        }
    }).catch(err => {
        console.log(err);
    });
};
const __VLS_ctx = {
    ...{},
    ...{},
};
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
    ...{ class: "my-score-view" },
});
;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "score-title" },
});
;
(__VLS_ctx.score);
[score,];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
//# sourceMappingURL=score-view.vue.js.map