from rest_framework.decorators import api_view, authentication_classes

from myapp.auth.authentication import TokenAuthtication
from myapp.handler import APIResponse
from myapp.models import ScoreExchange, ScoreLog, ScoreProduct, User
from myapp.serializers import ScoreExchangeSerializer, ScoreLogSerializer, ScoreProductSerializer


@api_view(['GET'])
def product_list(request):
    products = ScoreProduct.objects.filter(status__contains=request.GET.get('status', '')).order_by('-create_time')
    return APIResponse(code=0, msg='查询成功', data=ScoreProductSerializer(products, many=True).data)


@api_view(['GET'])
def logs(request):
    user_id = request.GET.get('userId', -1)
    queryset = ScoreLog.objects.filter(user=user_id).order_by('-create_time')
    return APIResponse(code=0, msg='查询成功', data=ScoreLogSerializer(queryset, many=True).data)


@api_view(['GET'])
def exchanges(request):
    user_id = request.GET.get('userId', -1)
    queryset = ScoreExchange.objects.filter(user=user_id).order_by('-create_time')
    return APIResponse(code=0, msg='查询成功', data=ScoreExchangeSerializer(queryset, many=True).data)


@api_view(['POST'])
@authentication_classes([TokenAuthtication])
def exchange(request):
    user_id = request.data.get('user') or request.data.get('userId')
    product_id = request.data.get('product') or request.data.get('productId')
    if not user_id or not product_id:
        return APIResponse(code=1, msg='参数错误')
    try:
        user = User.objects.get(pk=user_id)
        product = ScoreProduct.objects.get(pk=product_id, status='0')
    except (User.DoesNotExist, ScoreProduct.DoesNotExist):
        return APIResponse(code=1, msg='用户或商品不存在')
    if product.stock <= 0:
        return APIResponse(code=1, msg='库存不足')
    if (user.score or 0) < product.score:
        return APIResponse(code=1, msg='积分不足')
    user.score = (user.score or 0) - product.score
    user.save()
    product.stock -= 1
    product.save()
    ScoreLog.objects.create(user=user, score=-product.score, action='exchange', description='积分兑换')
    exchange_obj = ScoreExchange.objects.create(user=user, product=product, score=product.score, status='1')
    return APIResponse(code=0, msg='兑换成功', data=ScoreExchangeSerializer(exchange_obj).data)
