import datetime

from rest_framework.decorators import api_view, authentication_classes

from myapp.auth.authentication import AdminTokenAuthtication, TokenAuthtication
from myapp.handler import APIResponse
from myapp.models import Delivery, Order
from myapp.permission.permission import isDemoAdminUser
from myapp.serializers import DeliverySerializer


@api_view(['GET'])
def list_api(request):
    order_id = request.GET.get('orderId')
    user_id = request.GET.get('userId')
    queryset = Delivery.objects.all()
    if order_id:
        queryset = queryset.filter(order=order_id)
    if user_id:
        queryset = queryset.filter(order__user=user_id)
    serializer = DeliverySerializer(queryset.order_by('-create_time'), many=True)
    return APIResponse(code=0, msg='查询成功', data=serializer.data)


@api_view(['POST'])
@authentication_classes([AdminTokenAuthtication])
def ship(request):
    if isDemoAdminUser(request):
        return APIResponse(code=1, msg='演示帐号无法操作')
    order_id = request.data.get('order') or request.data.get('orderId')
    if not order_id:
        return APIResponse(code=1, msg='参数错误')
    try:
        order = Order.objects.get(pk=order_id)
    except Order.DoesNotExist:
        return APIResponse(code=1, msg='订单不存在')
    delivery, created = Delivery.objects.get_or_create(order=order)
    delivery.company = request.data.get('company', delivery.company)
    delivery.tracking_no = request.data.get('tracking_no') or request.data.get('trackingNo') or delivery.tracking_no
    delivery.remark = request.data.get('remark', delivery.remark)
    delivery.status = '1'
    delivery.ship_time = datetime.datetime.now()
    delivery.save()
    order.status = '4'
    order.save()
    return APIResponse(code=0, msg='发货成功', data=DeliverySerializer(delivery).data)


@api_view(['POST'])
@authentication_classes([TokenAuthtication])
def receive(request):
    order_id = request.data.get('order') or request.data.get('orderId') or request.GET.get('orderId')
    if not order_id:
        return APIResponse(code=1, msg='参数错误')
    try:
        delivery = Delivery.objects.get(order=order_id)
    except Delivery.DoesNotExist:
        return APIResponse(code=1, msg='物流不存在')
    delivery.status = '2'
    delivery.receive_time = datetime.datetime.now()
    delivery.save()
    if delivery.order:
        delivery.order.status = '5'
        delivery.order.save()
    return APIResponse(code=0, msg='确认收货成功', data=DeliverySerializer(delivery).data)
