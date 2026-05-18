import datetime

from rest_framework.decorators import api_view, authentication_classes

from myapp import utils
from myapp.auth.authentication import TokenAuthtication
from myapp.handler import APIResponse
from myapp.models import Order, SeckillActivity, SeckillOrder
from myapp.serializers import SeckillActivitySerializer, SeckillOrderSerializer


@api_view(['GET'])
def list_api(request):
    queryset = SeckillActivity.objects.all().order_by('-create_time')
    return APIResponse(code=0, msg='查询成功', data=SeckillActivitySerializer(queryset, many=True).data)


@api_view(['POST'])
@authentication_classes([TokenAuthtication])
def buy(request):
    user_id = request.data.get('user') or request.data.get('userId')
    activity_id = request.data.get('activity') or request.data.get('activityId')
    count = int(request.data.get('count', 1))
    if not user_id or not activity_id:
        return APIResponse(code=1, msg='参数错误')
    try:
        activity = SeckillActivity.objects.get(pk=activity_id)
    except SeckillActivity.DoesNotExist:
        return APIResponse(code=1, msg='活动不存在')
    now = datetime.datetime.now()
    if activity.start_time and activity.start_time.replace(tzinfo=None) > now:
        return APIResponse(code=1, msg='活动未开始')
    if activity.end_time and activity.end_time.replace(tzinfo=None) < now:
        return APIResponse(code=1, msg='活动已结束')
    if count > activity.limit_count:
        return APIResponse(code=1, msg='超过限购数量')
    if activity.stock < count:
        return APIResponse(code=1, msg='秒杀库存不足')
    bought = SeckillOrder.objects.filter(user=user_id, activity=activity).count()
    if bought:
        return APIResponse(code=1, msg='已参与该秒杀')
    order = Order.objects.create(
        order_number=str(utils.get_timestamp()), user_id=user_id, thing=activity.thing,
        count=count, status='1', total_amount=activity.seckill_price * count,
        pay_amount=activity.seckill_price * count
    )
    activity.stock -= count
    activity.save()
    seckill_order = SeckillOrder.objects.create(user_id=user_id, activity=activity, order=order, count=count)
    return APIResponse(code=0, msg='秒杀下单成功', data=SeckillOrderSerializer(seckill_order).data)
