<template>
  <div class="page-view">
    <a-tabs v-model:activeKey="activeKey" @change="loadData">
      <a-tab-pane v-for="item in modules" :key="item.key" :tab="item.title">
        <div class="table-operations">
          <a-space>
            <a-button type="primary" @click="openCreate(item)">新增</a-button>
            <a-button @click="loadData">刷新</a-button>
          </a-space>
        </div>
        <a-table rowKey="id" :loading="loading" :columns="columns" :data-source="dataList" :scroll="{ x: 'max-content' }">
          <template #bodyCell="{ record, column }">
            <template v-if="column.key === 'operation'">
              <a-space>
                <a @click="openEdit(item, record)">编辑</a>
                <a-popconfirm title="确定删除?" @confirm="remove(item, record)">
                  <a>删除</a>
                </a-popconfirm>
                <a v-if="item.key === 'delivery'" @click="ship(record)">发货</a>
                <a v-if="item.key === 'refund'" @click="audit(record, '1')">通过</a>
                <a v-if="item.key === 'refund'" @click="audit(record, '2')">拒绝</a>
              </a-space>
            </template>
          </template>
        </a-table>
      </a-tab-pane>
    </a-tabs>

    <a-modal v-model:visible="modalVisible" :title="modalTitle" @ok="submitForm">
      <a-form :model="form" layout="vertical">
        <a-form-item v-for="field in currentFields" :key="field" :label="field">
          <a-input v-model:value="form[field]" />
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { message } from 'ant-design-vue'
import { actionApi, createApi, deleteApi, listApi, updateApi } from '/@/api/admin/module'

const modules = [
  { key: 'payment', title: '支付管理', list: '/myapp/admin/payment/list', create: '/myapp/admin/payment/create', update: '/myapp/admin/payment/update', delete: '/myapp/admin/payment/delete', fields: ['payment_number', 'order', 'user', 'method', 'amount', 'status'] },
  { key: 'delivery', title: '物流管理', list: '/myapp/admin/delivery/list', create: '/myapp/admin/delivery/create', update: '/myapp/admin/delivery/update', delete: '/myapp/admin/delivery/delete', fields: ['order', 'company', 'tracking_no', 'status', 'remark'] },
  { key: 'coupon', title: '优惠券', list: '/myapp/admin/coupon/list', create: '/myapp/admin/coupon/create', update: '/myapp/admin/coupon/update', delete: '/myapp/admin/coupon/delete', fields: ['title', 'coupon_type', 'threshold_amount', 'discount_amount', 'total_count', 'start_time', 'end_time', 'status'] },
  { key: 'scoreProduct', title: '积分商品', list: '/myapp/admin/score/product/list', create: '/myapp/admin/score/product/create', update: '/myapp/admin/score/product/update', delete: '/myapp/admin/score/product/delete', fields: ['title', 'score', 'stock', 'description', 'status'] },
  { key: 'seckill', title: '秒杀活动', list: '/myapp/admin/seckill/list', create: '/myapp/admin/seckill/create', update: '/myapp/admin/seckill/update', delete: '/myapp/admin/seckill/delete', fields: ['title', 'thing', 'seckill_price', 'stock', 'limit_count', 'start_time', 'end_time', 'status'] },
  { key: 'groupbuy', title: '拼团活动', list: '/myapp/admin/groupbuy/list', create: '/myapp/admin/groupbuy/create', update: '/myapp/admin/groupbuy/update', delete: '/myapp/admin/groupbuy/delete', fields: ['title', 'thing', 'group_price', 'people_count', 'valid_hours', 'status'] },
  { key: 'refund', title: '售后退款', list: '/myapp/admin/refund/list', create: '/myapp/admin/refund/create', update: '/myapp/admin/refund/update', delete: '/myapp/admin/refund/delete', fields: ['order', 'user', 'refund_type', 'reason', 'amount', 'status', 'admin_remark'] },
  { key: 'qaQuestion', title: '商品问答', list: '/myapp/admin/qa/question/list', create: '/myapp/admin/qa/question/create', update: '/myapp/admin/qa/question/update', delete: '/myapp/admin/qa/question/delete', fields: ['user', 'thing', 'content', 'status'] },
  { key: 'stock', title: '库存流水', list: '/myapp/admin/stock/list', create: '/myapp/admin/stock/adjust', update: '/myapp/admin/stock/adjust', delete: '', fields: ['thing', 'action', 'quantity', 'operator', 'remark'] },
  { key: 'role', title: '角色管理', list: '/myapp/admin/permission/role/list', create: '/myapp/admin/permission/role/create', update: '/myapp/admin/permission/role/update', delete: '/myapp/admin/permission/role/delete', fields: ['name', 'code', 'description'] },
  { key: 'permission', title: '权限管理', list: '/myapp/admin/permission/list', create: '/myapp/admin/permission/create', update: '/myapp/admin/permission/update', delete: '/myapp/admin/permission/delete', fields: ['name', 'code', 'permission_type', 'path', 'parent'] },
  { key: 'message', title: '站内消息', list: '/myapp/admin/message/list', create: '/myapp/admin/message/create', update: '/myapp/admin/message/update', delete: '/myapp/admin/message/delete', fields: ['user', 'title', 'content', 'message_type', 'is_read'] },
]

const route = useRoute()
const activeKey = ref(String(route.meta?.moduleKey || 'payment'))
const dataList = ref<any[]>([])
const loading = ref(false)
const modalVisible = ref(false)
const modalTitle = ref('')
const editing = ref<any>(null)
const form = reactive<any>({})

const current = computed(() => modules.find(i => i.key === activeKey.value) as any)
const currentFields = computed(() => current.value?.fields || [])
const columns = computed(() => {
  const sample = dataList.value[0] || {}
  const keys = Object.keys(sample).filter(k => !['cover', 'image', 'proof'].includes(k)).slice(0, 9)
  return [...keys.map(k => ({ title: k, dataIndex: k, key: k, ellipsis: true })), { title: '操作', key: 'operation', width: 220 }]
})

const loadData = () => {
  loading.value = true
  listApi(current.value.list)
    .then(r => {
      dataList.value = r.data || []
      loading.value = false
    })
    .catch(e => {
      loading.value = false
      message.error(e.msg || '加载失败')
    })
}

const resetForm = () => {
  Object.keys(form).forEach(k => delete form[k])
  currentFields.value.forEach((k: string) => {
    form[k] = ''
  })
}

const openCreate = (item: any) => {
  activeKey.value = item.key
  editing.value = null
  resetForm()
  modalTitle.value = '新增' + item.title
  modalVisible.value = true
}

const openEdit = (item: any, record: any) => {
  activeKey.value = item.key
  editing.value = record
  resetForm()
  currentFields.value.forEach((k: string) => {
    form[k] = record[k]
  })
  modalTitle.value = '编辑' + item.title
  modalVisible.value = true
}

const submitForm = () => {
  const api = current.value
  if (api.key === 'stock') {
    actionApi('/myapp/admin/stock/adjust', {}, form).then(() => {
      message.success('操作成功')
      modalVisible.value = false
      loadData()
    })
    return
  }
  const req = editing.value ? updateApi(api.update, { id: editing.value.id }, form) : createApi(api.create, form)
  req.then(() => {
    message.success('保存成功')
    modalVisible.value = false
    loadData()
  }).catch(e => message.error(e.msg || '保存失败'))
}

const remove = (item: any, record: any) => {
  if (!item.delete) {
    message.warn('该模块不支持删除')
    return
  }
  deleteApi(item.delete, { ids: record.id }).then(() => {
    message.success('删除成功')
    loadData()
  })
}

const ship = (record: any) => {
  actionApi('/myapp/admin/delivery/ship', {}, {
    orderId: record.order,
    company: record.company || '默认物流',
    trackingNo: record.tracking_no || `NO${Date.now()}`,
    remark: record.remark,
  }).then(() => {
    message.success('发货成功')
    loadData()
  })
}

const audit = (record: any, status: string) => {
  actionApi('/myapp/admin/refund/audit', { id: record.id }, { status }).then(() => {
    message.success('审核成功')
    loadData()
  })
}

watch(() => route.meta?.moduleKey, key => {
  if (key) {
    activeKey.value = String(key)
    loadData()
  }
})

onMounted(loadData)
</script>

<style scoped lang="less">
.page-view { min-height: 100%; background: #fff; padding: 24px; }
.table-operations { margin-bottom: 16px; text-align: right; }
</style>
