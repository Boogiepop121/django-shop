// 路由表
const constantRouterMap = [
  // ************* 前台路由 **************
  {
    path: '/',
    redirect: '/index'
  },
  {
    path: '/index',
    name: 'index',
    redirect: '/index/portal',
    component: () => import('/@/views/index/index.vue'),
    children: [
      {
        path: 'login',
        name: 'login',
        component: () => import('/@/views/index/login.vue')
      },
      {
        path: 'register',
        name: 'register',
        component: () => import('/@/views/index/register.vue')
      },
      {
        path: 'portal',
        name: 'portal',
        component: () => import('/@/views/index/portal.vue')
      },
      {
        path: 'detail',
        name: 'detail',
        component: () => import('/@/views/index/detail.vue')
      },
      {
        path: 'confirm',
        name: 'confirm',
        component: () => import('/@/views/index/confirm.vue')
      },
      {
        path: 'pay',
        name: 'pay',
        component: () => import('/@/views/index/pay.vue')
      },
      {
        path: 'search',
        name: 'search',
        component: () => import('/@/views/index/search.vue')
      },
      {
        path: 'modules',
        name: 'indexModules',
        component: () => import('/@/views/index/modules.vue')
      },
      { path: 'cart', name: 'indexCart', meta: { moduleKey: 'cart' }, component: () => import('/@/views/index/modules.vue') },
      { path: 'coupon', name: 'indexCoupon', meta: { moduleKey: 'coupon' }, component: () => import('/@/views/index/modules.vue') },
      { path: 'score-mall', name: 'indexScoreMall', meta: { moduleKey: 'score' }, component: () => import('/@/views/index/modules.vue') },
      { path: 'seckill', name: 'indexSeckill', meta: { moduleKey: 'seckill' }, component: () => import('/@/views/index/modules.vue') },
      { path: 'groupbuy', name: 'indexGroupbuy', meta: { moduleKey: 'groupbuy' }, component: () => import('/@/views/index/modules.vue') },
      { path: 'refund', name: 'indexRefund', meta: { moduleKey: 'refund' }, component: () => import('/@/views/index/modules.vue') },
      { path: 'qa', name: 'indexQa', meta: { moduleKey: 'qa' }, component: () => import('/@/views/index/modules.vue') },
      { path: 'compare', name: 'indexCompare', meta: { moduleKey: 'compare' }, component: () => import('/@/views/index/modules.vue') },
      { path: 'payments', name: 'indexPayments', meta: { moduleKey: 'payment' }, component: () => import('/@/views/index/modules.vue') },
      { path: 'deliveries', name: 'indexDeliveries', meta: { moduleKey: 'delivery' }, component: () => import('/@/views/index/modules.vue') },
      {
        path: 'usercenter',
        name: 'usercenter',
        redirect: '/index/usercenter/addressView',
        component: () => import('/@/views/index/usercenter.vue'),
        children: [
          {
            path: 'addressView',
            name: 'addressView',
            component: () => import('/@/views/index/user/address-view.vue')
          },
          {
            path: 'wishThingView',
            name: 'wishThingView',
            component: () => import('/@/views/index/user/wish-thing-view.vue')
          },
          {
            path: 'collectThingView',
            name: 'collectThingView',
            component: () => import('/@/views/index/user/collect-thing-view.vue')
          },
          {
            path: 'orderView',
            name: 'orderView',
            component: () => import('/@/views/index/user/order-view.vue')
          },
          {
            path: 'orderView',
            name: 'orderView',
            component: () => import('/@/views/index/user/order-view.vue')
          },
          {
            path: 'userInfoEditView',
            name: 'userInfoEditView',
            component: () => import('/@/views/index/user/userinfo-edit-view.vue')
          },
          {
            path: 'followView',
            name: 'followView',
            component: () => import('/@/views/index/user/follow-view.vue')
          },
          {
            path: 'fansView',
            name: 'fansView',
            component: () => import('/@/views/index/user/fans-view.vue')
          },
          {
            path: 'scoreView',
            name: 'scoreView',
            component: () => import('/@/views/index/user/score-view.vue')
          },
          {
            path: 'commentView',
            name: 'commentView',
            component: () => import('/@/views/index/user/comment-view.vue')
          },
          {
            path: 'securityView',
            name: 'securityView',
            component: () => import('/@/views/index/user/security-view.vue')
          },
          {
            path: 'pushView',
            name: 'pushView',
            component: () => import('/@/views/index/user/push-view.vue')
          },
          {
            path: 'messageView',
            name: 'messageView',
            component: () => import('/@/views/index/user/message-view.vue')
          },
        ]
      }
    ]
  },
  {
    path: '/adminLogin',
    name: 'adminLogin',
    component: () => import('/@/views/admin/admin-login.vue'),
  },
  {
    path: '/admin',
    name: 'admin',
    redirect: '/admin/overview',
    component: () => import('/@/views/admin/main.vue'),
    children: [
      { path: 'overview', name: 'overview', component: () => import('/@/views/admin/overview.vue') },
      { path: 'order', name: 'order', component: () => import('/@/views/admin/order.vue') },
      { path: 'thing', name: 'thing', component: () => import('/@/views/admin/thing.vue') },
      { path: 'comment', name: 'comment', component: () => import('/@/views/admin/comment.vue') },
      { path: 'user', name: 'user', component: () => import('/@/views/admin/user.vue') },
      { path: 'classification', name: 'classification', component: () => import('/@/views/admin/classification.vue') },
      { path: 'tag', name: 'tag', component: () => import('/@/views/admin/tag.vue') },
      { path: 'ad', name: 'ad', component: () => import('/@/views/admin/ad.vue') },
      { path: 'notice', name: 'notice', component: () => import('/@/views/admin/notice.vue') },
      { path: 'loginLog', name: 'loginLog', component: () => import('/@/views/admin/login-log.vue') },
      { path: 'opLog', name: 'opLog', component: () => import('/@/views/admin/op-log.vue') },
      { path: 'errorLog', name: 'errorLog', component: () => import('/@/views/admin/error-log.vue') },
      { path: 'sysInfo', name: 'sysInfo', component: () => import('/@/views/admin/sys-info.vue') },
      { path: 'modules', name: 'adminModules', component: () => import('/@/views/admin/modules.vue') },
      { path: 'payment', name: 'adminPayment', meta: { moduleKey: 'payment' }, component: () => import('/@/views/admin/modules.vue') },
      { path: 'delivery', name: 'adminDelivery', meta: { moduleKey: 'delivery' }, component: () => import('/@/views/admin/modules.vue') },
      { path: 'coupon', name: 'adminCoupon', meta: { moduleKey: 'coupon' }, component: () => import('/@/views/admin/modules.vue') },
      { path: 'score-product', name: 'adminScoreProduct', meta: { moduleKey: 'scoreProduct' }, component: () => import('/@/views/admin/modules.vue') },
      { path: 'seckill', name: 'adminSeckill', meta: { moduleKey: 'seckill' }, component: () => import('/@/views/admin/modules.vue') },
      { path: 'groupbuy', name: 'adminGroupbuy', meta: { moduleKey: 'groupbuy' }, component: () => import('/@/views/admin/modules.vue') },
      { path: 'refund', name: 'adminRefund', meta: { moduleKey: 'refund' }, component: () => import('/@/views/admin/modules.vue') },
      { path: 'qa', name: 'adminQa', meta: { moduleKey: 'qaQuestion' }, component: () => import('/@/views/admin/modules.vue') },
      { path: 'stock', name: 'adminStock', meta: { moduleKey: 'stock' }, component: () => import('/@/views/admin/modules.vue') },
      { path: 'role', name: 'adminRole', meta: { moduleKey: 'role' }, component: () => import('/@/views/admin/modules.vue') },
      { path: 'permission', name: 'adminPermission', meta: { moduleKey: 'permission' }, component: () => import('/@/views/admin/modules.vue') },
      { path: 'message', name: 'adminMessage', meta: { moduleKey: 'message' }, component: () => import('/@/views/admin/modules.vue') },
    ]
  },
];

export default constantRouterMap;
