from rest_framework.decorators import api_view, authentication_classes

from myapp.auth.authentication import AdminTokenAuthtication
from myapp.handler import APIResponse
from myapp.models import StockLog, Thing
from myapp.serializers import StockLogSerializer


@api_view(['GET'])
def list_api(request):
    thing_id = request.GET.get('thingId')
    queryset = StockLog.objects.all()
    if thing_id:
        queryset = queryset.filter(thing=thing_id)
    return APIResponse(code=0, msg='查询成功', data=StockLogSerializer(queryset.order_by('-create_time'), many=True).data)


@api_view(['POST'])
@authentication_classes([AdminTokenAuthtication])
def adjust(request):
    thing_id = request.data.get('thing') or request.data.get('thingId')
    action = request.data.get('action', 'adjust')
    quantity = int(request.data.get('quantity', 0))
    if not thing_id:
        return APIResponse(code=1, msg='参数错误')
    try:
        thing = Thing.objects.get(pk=thing_id)
    except Thing.DoesNotExist:
        return APIResponse(code=1, msg='商品不存在')
    before_stock = thing.repertory
    if action == 'in':
        after_stock = before_stock + abs(quantity)
    elif action == 'out':
        after_stock = before_stock - abs(quantity)
    else:
        after_stock = quantity
    if after_stock < 0:
        return APIResponse(code=1, msg='库存不能小于0')
    thing.repertory = after_stock
    thing.save()
    log = StockLog.objects.create(
        thing=thing, action=action, quantity=quantity, before_stock=before_stock, after_stock=after_stock,
        operator_id=request.data.get('operator') or request.data.get('operatorId'), remark=request.data.get('remark')
    )
    return APIResponse(code=0, msg='库存调整成功', data=StockLogSerializer(log).data)


@api_view(['GET'])
def low_stock(request):
    threshold = int(request.GET.get('threshold', 10))
    things = Thing.objects.filter(repertory__lte=threshold).values('id', 'title', 'repertory')
    return APIResponse(code=0, msg='查询成功', data=list(things))
