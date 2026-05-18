from rest_framework.decorators import api_view, authentication_classes

from myapp.auth.authentication import AdminTokenAuthtication, TokenAuthtication
from myapp.handler import APIResponse
from myapp.permission.permission import isDemoAdminUser


def admin_list_view(model, serializer_class, order_field='-create_time'):
    @api_view(['GET'])
    def view(request):
        queryset = model.objects.all()
        try:
            queryset = queryset.order_by(order_field)
        except Exception:
            queryset = queryset.order_by('-id')
        serializer = serializer_class(queryset, many=True)
        return APIResponse(code=0, msg='查询成功', data=serializer.data)
    return view


def admin_create_view(serializer_class):
    @api_view(['POST'])
    @authentication_classes([AdminTokenAuthtication])
    def view(request):
        if isDemoAdminUser(request):
            return APIResponse(code=1, msg='演示帐号无法操作')
        serializer = serializer_class(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return APIResponse(code=0, msg='创建成功', data=serializer.data)
        print(serializer.errors)
        return APIResponse(code=1, msg='创建失败')
    return view


def admin_update_view(model, serializer_class):
    @api_view(['POST'])
    @authentication_classes([AdminTokenAuthtication])
    def view(request):
        if isDemoAdminUser(request):
            return APIResponse(code=1, msg='演示帐号无法操作')
        try:
            obj = model.objects.get(pk=request.GET.get('id', -1))
        except model.DoesNotExist:
            return APIResponse(code=1, msg='对象不存在')
        serializer = serializer_class(obj, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return APIResponse(code=0, msg='更新成功', data=serializer.data)
        print(serializer.errors)
        return APIResponse(code=1, msg='更新失败')
    return view


def admin_delete_view(model):
    @api_view(['POST'])
    @authentication_classes([AdminTokenAuthtication])
    def view(request):
        if isDemoAdminUser(request):
            return APIResponse(code=1, msg='演示帐号无法操作')
        ids = request.GET.get('ids')
        if not ids:
            return APIResponse(code=1, msg='参数错误')
        model.objects.filter(id__in=ids.split(',')).delete()
        return APIResponse(code=0, msg='删除成功')
    return view


def index_list_view(model, serializer_class, user_filter=False, thing_filter=False, order_field='-create_time'):
    @api_view(['GET'])
    def view(request):
        queryset = model.objects.all()
        user_id = request.GET.get('userId') or request.GET.get('user')
        thing_id = request.GET.get('thingId') or request.GET.get('thing')
        if user_filter and user_id:
            queryset = queryset.filter(user=user_id)
        if thing_filter and thing_id:
            queryset = queryset.filter(thing=thing_id)
        try:
            queryset = queryset.order_by(order_field)
        except Exception:
            queryset = queryset.order_by('-id')
        serializer = serializer_class(queryset, many=True)
        return APIResponse(code=0, msg='查询成功', data=serializer.data)
    return view


def index_create_view(serializer_class):
    @api_view(['POST'])
    @authentication_classes([TokenAuthtication])
    def view(request):
        serializer = serializer_class(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return APIResponse(code=0, msg='创建成功', data=serializer.data)
        print(serializer.errors)
        return APIResponse(code=1, msg='创建失败')
    return view


def index_update_view(model, serializer_class):
    @api_view(['POST'])
    @authentication_classes([TokenAuthtication])
    def view(request):
        try:
            obj = model.objects.get(pk=request.GET.get('id', -1))
        except model.DoesNotExist:
            return APIResponse(code=1, msg='对象不存在')
        serializer = serializer_class(obj, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return APIResponse(code=0, msg='更新成功', data=serializer.data)
        print(serializer.errors)
        return APIResponse(code=1, msg='更新失败')
    return view


def index_delete_view(model):
    @api_view(['POST'])
    @authentication_classes([TokenAuthtication])
    def view(request):
        ids = request.GET.get('ids') or request.GET.get('id')
        if not ids:
            return APIResponse(code=1, msg='参数错误')
        model.objects.filter(id__in=str(ids).split(',')).delete()
        return APIResponse(code=0, msg='删除成功')
    return view
