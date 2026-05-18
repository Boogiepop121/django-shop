import datetime

from rest_framework.decorators import api_view, authentication_classes

from myapp.auth.authentication import AdminTokenAuthtication, TokenAuthtication
from myapp.handler import APIResponse
from myapp.models import Order, Refund
from myapp.permission.permission import isDemoAdminUser
from myapp.serializers import RefundSerializer


@api_view(['GET'])
def list_api(request):
    user_id = request.GET.get('userId')
    queryset = Refund.objects.all()
    if user_id:
        queryset = queryset.filter(user=user_id)
    return APIResponse(code=0, msg='查询成功', data=RefundSerializer(queryset.order_by('-create_time'), many=True).data)


@api_view(['POST'])
@authentication_classes([TokenAuthtication])
def apply(request):
    order_id = request.data.get('order') or request.data.get('orderId')
    if not order_id:
        return APIResponse(code=1, msg='参数错误')
    try:
        order = Order.objects.get(pk=order_id)
    except Order.DoesNotExist:
        return APIResponse(code=1, msg='订单不存在')
    refund = Refund.objects.create(
        order=order, user=order.user, refund_type=request.data.get('refund_type', 'refund'),
        reason=request.data.get('reason'), amount=request.data.get('amount') or order.pay_amount or order.total_amount
    )
    order.status = '6'
    order.save()
    return APIResponse(code=0, msg='申请成功', data=RefundSerializer(refund).data)


@api_view(['POST'])
@authentication_classes([AdminTokenAuthtication])
def audit(request):
    if isDemoAdminUser(request):
        return APIResponse(code=1, msg='演示帐号无法操作')
    refund_id = request.GET.get('id') or request.data.get('id')
    status = request.data.get('status')
    if not refund_id or status not in ['1', '2', '3', '4']:
        return APIResponse(code=1, msg='参数错误')
    try:
        refund = Refund.objects.get(pk=refund_id)
    except Refund.DoesNotExist:
        return APIResponse(code=1, msg='售后单不存在')
    refund.status = status
    refund.admin_remark = request.data.get('admin_remark', refund.admin_remark)
    refund.audit_time = datetime.datetime.now()
    refund.save()
    if refund.order and status in ['1', '3']:
        refund.order.status = '6'
        refund.order.save()
    return APIResponse(code=0, msg='审核成功', data=RefundSerializer(refund).data)
