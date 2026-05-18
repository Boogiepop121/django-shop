from rest_framework.decorators import api_view, authentication_classes

from myapp.auth.authentication import TokenAuthtication
from myapp.handler import APIResponse
from myapp.models import Cart, Thing
from myapp.serializers import CartSerializer


@api_view(['GET'])
def list_api(request):
    user_id = request.GET.get('userId', -1)
    carts = Cart.objects.filter(user=user_id).order_by('-create_time')
    serializer = CartSerializer(carts, many=True)
    return APIResponse(code=0, msg='查询成功', data=serializer.data)


@api_view(['POST'])
@authentication_classes([TokenAuthtication])
def add(request):
    user_id = request.data.get('user') or request.data.get('userId')
    thing_id = request.data.get('thing') or request.data.get('thingId')
    count = int(request.data.get('count', 1))
    if not user_id or not thing_id:
        return APIResponse(code=1, msg='参数错误')
    try:
        thing = Thing.objects.get(pk=thing_id)
    except Thing.DoesNotExist:
        return APIResponse(code=1, msg='商品不存在')
    if thing.repertory < count:
        return APIResponse(code=1, msg='库存不足')
    cart, created = Cart.objects.get_or_create(user_id=user_id, thing_id=thing_id, defaults={'count': count})
    if not created:
        new_count = cart.count + count
        if thing.repertory < new_count:
            return APIResponse(code=1, msg='库存不足')
        cart.count = new_count
        cart.selected = True
        cart.save()
    serializer = CartSerializer(cart)
    return APIResponse(code=0, msg='加入成功', data=serializer.data)


@api_view(['POST'])
@authentication_classes([TokenAuthtication])
def update(request):
    try:
        cart = Cart.objects.get(pk=request.GET.get('id', -1))
    except Cart.DoesNotExist:
        return APIResponse(code=1, msg='对象不存在')
    count = request.data.get('count')
    selected = request.data.get('selected')
    if count is not None:
        count = int(count)
        if count <= 0:
            return APIResponse(code=1, msg='数量必须大于0')
        if cart.thing and cart.thing.repertory < count:
            return APIResponse(code=1, msg='库存不足')
        cart.count = count
    if selected is not None:
        cart.selected = selected in [True, 'true', 'True', '1', 1]
    cart.save()
    serializer = CartSerializer(cart)
    return APIResponse(code=0, msg='更新成功', data=serializer.data)


@api_view(['POST'])
@authentication_classes([TokenAuthtication])
def delete(request):
    ids = request.GET.get('ids') or request.GET.get('id')
    if not ids:
        return APIResponse(code=1, msg='参数错误')
    Cart.objects.filter(id__in=str(ids).split(',')).delete()
    return APIResponse(code=0, msg='删除成功')


@api_view(['POST'])
@authentication_classes([TokenAuthtication])
def clear(request):
    user_id = request.data.get('user') or request.data.get('userId') or request.GET.get('userId')
    if not user_id:
        return APIResponse(code=1, msg='参数错误')
    Cart.objects.filter(user=user_id).delete()
    return APIResponse(code=0, msg='清空成功')


@api_view(['GET'])
def settle(request):
    user_id = request.GET.get('userId', -1)
    carts = Cart.objects.filter(user=user_id, selected=True).order_by('-create_time')
    serializer = CartSerializer(carts, many=True)
    total_amount = 0
    for cart in carts:
        try:
            total_amount += float(cart.thing.price) * cart.count
        except Exception:
            total_amount += 0
    return APIResponse(code=0, msg='查询成功', data={'items': serializer.data, 'total_amount': total_amount})
