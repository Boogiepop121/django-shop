from rest_framework.decorators import api_view, authentication_classes

from myapp.auth.authentication import TokenAuthtication
from myapp.handler import APIResponse
from myapp.models import Compare
from myapp.serializers import CompareSerializer


@api_view(['GET'])
def list_api(request):
    user_id = request.GET.get('userId', -1)
    queryset = Compare.objects.filter(user=user_id).order_by('-create_time')
    return APIResponse(code=0, msg='查询成功', data=CompareSerializer(queryset, many=True).data)


@api_view(['POST'])
@authentication_classes([TokenAuthtication])
def add(request):
    user_id = request.data.get('user') or request.data.get('userId')
    thing_id = request.data.get('thing') or request.data.get('thingId')
    if not user_id or not thing_id:
        return APIResponse(code=1, msg='参数错误')
    if Compare.objects.filter(user=user_id).count() >= 5:
        return APIResponse(code=1, msg='最多对比5个商品')
    compare, created = Compare.objects.get_or_create(user_id=user_id, thing_id=thing_id)
    if not created:
        return APIResponse(code=1, msg='已加入对比')
    return APIResponse(code=0, msg='加入成功', data=CompareSerializer(compare).data)


@api_view(['POST'])
@authentication_classes([TokenAuthtication])
def delete(request):
    ids = request.GET.get('ids') or request.GET.get('id')
    if not ids:
        return APIResponse(code=1, msg='参数错误')
    Compare.objects.filter(id__in=str(ids).split(',')).delete()
    return APIResponse(code=0, msg='删除成功')
