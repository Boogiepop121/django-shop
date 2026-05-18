from rest_framework.decorators import api_view, authentication_classes

from myapp.auth.authentication import TokenAuthtication
from myapp.handler import APIResponse
from myapp.models import Message
from myapp.serializers import MessageSerializer


@api_view(['GET'])
def list_api(request):
    user_id = request.GET.get('userId')
    queryset = Message.objects.all()
    if user_id:
        queryset = queryset.filter(user=user_id)
    serializer = MessageSerializer(queryset.order_by('-create_time'), many=True)
    return APIResponse(code=0, msg='查询成功', data=serializer.data)


@api_view(['POST'])
@authentication_classes([TokenAuthtication])
def read(request):
    ids = request.GET.get('ids') or request.data.get('ids') or request.GET.get('id') or request.data.get('id')
    if not ids:
        return APIResponse(code=1, msg='参数错误')
    Message.objects.filter(id__in=str(ids).split(',')).update(is_read=True)
    return APIResponse(code=0, msg='已读成功')


@api_view(['POST'])
@authentication_classes([TokenAuthtication])
def delete(request):
    ids = request.GET.get('ids') or request.GET.get('id')
    if not ids:
        return APIResponse(code=1, msg='参数错误')
    Message.objects.filter(id__in=str(ids).split(',')).delete()
    return APIResponse(code=0, msg='删除成功')
