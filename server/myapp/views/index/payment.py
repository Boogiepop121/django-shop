import datetime

from rest_framework.decorators import api_view, authentication_classes

from myapp import utils
from myapp.auth.authentication import TokenAuthtication
from myapp.handler import APIResponse
from myapp.models import Order, Payment
from myapp.serializers import PaymentSerializer


@api_view(['GET'])
def list_api(request):
    user_id = request.GET.get('userId')
    queryset = Payment.objects.all()
    if user_id:
        queryset = queryset.filter(user=user_id)
    serializer = PaymentSerializer(queryset.order_by('-create_time'), many=True)
    return APIResponse(code=0, msg='查询成功', data=serializer.data)


@api_view(['POST'])
@authentication_classes([TokenAuthtication])
def create(request):
    order_id = request.data.get('order') or request.data.get('orderId')
    method = request.data.get('method', 'balance')
    if not order_id:
        return APIResponse(code=1, msg='参数错误')
    try:
        order = Order.objects.get(pk=order_id)
    except Order.DoesNotExist:
        return APIResponse(code=1, msg='订单不存在')
    amount = order.pay_amount or order.total_amount
    payment = Payment.objects.create(
        payment_number=str(utils.get_timestamp()),
        order=order,
        user=order.user,
        method=method,
        amount=amount,
        status='0'
    )
    serializer = PaymentSerializer(payment)
    return APIResponse(code=0, msg='创建成功', data=serializer.data)


@api_view(['POST'])
@authentication_classes([TokenAuthtication])
def pay(request):
    payment_id = request.GET.get('id') or request.data.get('id')
    if not payment_id:
        return APIResponse(code=1, msg='参数错误')
    try:
        payment = Payment.objects.get(pk=payment_id)
    except Payment.DoesNotExist:
        return APIResponse(code=1, msg='支付记录不存在')
    order = payment.order
    if not order:
        return APIResponse(code=1, msg='订单不存在')
    if payment.status == '1':
        return APIResponse(code=0, msg='已支付', data=PaymentSerializer(payment).data)
    if order.thing and order.thing.repertory < order.count:
        return APIResponse(code=1, msg='库存不足')
    now = datetime.datetime.now()
    payment.status = '1'
    payment.pay_time = now
    payment.save()
    order.status = '3'
    order.pay_time = now
    order.save()
    if order.thing:
        order.thing.repertory = max(order.thing.repertory - order.count, 0)
        order.thing.save()
    return APIResponse(code=0, msg='支付成功', data=PaymentSerializer(payment).data)
