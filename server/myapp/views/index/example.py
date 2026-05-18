from rest_framework.decorators import api_view,authentication_classes

from myapp import utils
from myapp.models import User, Thing, Tag
from myapp.serializers import UserSerializer, LoginLogSerializer, ListThingSerializer, ThingSerializer, \
    DetailThingSerializer, OrderSerializer
from myapp.utils import md5value
from myapp.handler import APIResponse
from myapp.auth.authentication import TokenAuthtication
import datetime

@api_view(['POST'])
def login(request):
    username = request.data['username'].lower()
    password = utils.md5value(request.data['passward'])
    users = User.objects.filter(password=password, username=username)
    if len(users) > 0:
        user = users[0]
        data = {
            'username': username,
            'password': password,
            'token': md5value(username)
        }
        serializer = UserSerializer(data=data)
        if serializer.is_valid():
            serializer.save()
            return APIResponse(data=serializer.data)


def make_login_log(request):
    try:
        username = request.data['username']
        data = {
            'username': username,
            'ip': utils.get_ip(request),
            'ua': utils.get_ua(request)
        }
        serializer = LoginLogSerializer(data=data)
        if serializer.is_valid():
            serializer.save()

        else:
            print(serializer.errors)
    except Exception as e:
        print(e)


@api_view(['POST'])
def register(request):
    username = request.data.get('username')
    password = request.data.get('password')
    repassword = request.data.get('repassword')
    if not username or not password or not repassword:
        return APIResponse(code=1, msg='账号或密码不能为空')
    if password != repassword:
        return APIResponse(code=1, msg='密码不一致')
    users = User.objects.filter(username=username)
    if len(users) > 0:
        return APIResponse(code=1, msg='用户名已存在')
    data = {
        'username': username,
        'password': password,
        'role': 1,
        'status': 0
    }
    data.update({'password': md5value(request.data['password'])})
    serializer = UserSerializer(data=data)
    if serializer.is_valid():
        serializer.save()
        return APIResponse(code=0, msg='注册成功', data=serializer.data)
    else:
        print(serializer.errors)
    return APIResponse(code=1, msg='注册失败')

@api_view(['GET'])
def info(request):
    if request.method == 'GET':
        pk = request.GET.get('id', -1)
        user = User.objects.get(pk=pk)
        serializer = UserSerializer(user)
        return APIResponse(code=0, msg='查询成功', data=serializer.data)

@api_view(['GET'])
def list_api(request):
    if request.method == 'GET':
        keyword = request.GET.get('keyword')
        c = request.GET.get('c')
        tag = request.GET.get('tag')
        sort = request.GET.get('sort', 'recent')
        order = '-create_time'
        if sort == 'recent':
            order = '-create_time'
        elif sort == 'hot' or sort == 'recoment':
            order = '-pv'
        if keyword:
            things = Thing.objects.filter(title__contains=keyword).order_by(order)

        # todo
        elif c and int(c)>0:
            ids = [c]
            things = Thing.objects.filter(classification_id__in=ids).order_by(order)

        elif tag:
            tag = Tag.objects.get(id=tag)
            things = tag.thing_set.all().order_by(order)
        else:
            #defer就是排除先不查，，以提高查询效率
            things = Thing.objects.all().defer('wish').order_by(order)

        serializer = ListThingSerializer(things, many=True)
        return APIResponse(code=0, msg='查询成功', data=serializer.data)

@api_view(['GET'])
def detail(request):
    try:
        pk = request.GET.get('id', -1)
        thing = Thing.objects.filter(id=pk)
    except Thing.DoesNotExist:
        utils.log_error(request, '对象不存在')
        return APIResponse(code=1, msg='对象不存在')
    if request.method == 'GET':
        serializer = ThingSerializer(thing)
        return APIResponse(code=0, msg='查询成功', data=serializer.data)

@api_view(['POST'])
def increaseWishCount(request):
    try:
        pk = request.data.get('id', -1)
        thing = Thing.objects.filter(id=pk)
        thing.wish_count = thing.wish_count + 1
        thing.save()
    except Thing.DoesNotExist:
        utils.log_error(request, '对象不存在')
        return APIResponse(code=1, msg='对象不存在')
    serializer = ThingSerializer(thing)
    return APIResponse(code=0, msg='操作成功', data=serializer.data)

@api_view(['POST'])
def increaseRecommentCount(request):
    try:
        pk = request.data.geat('id', -1)
        thing = Thing.objects.filter(id=pk)
        thing.recommend_count = thing.recommend_count + 1
        thing.save()
    except Thing.DoesNotExist:
        utils.log_error(request, "对象不存在")
        return APIResponse(code=1, msg='对象不存在')

    serializer = ThingSerializer(thing)
    return APIResponse(code=0, msg='操作成功', data=serializer.data)

@api_view(['POST'])
def addWishUser(request):
    try:
        username = request.data.get('username', -1)
        thingId = request.data.get('thingId', -1)

        if username and thingId:
            user = User.objects.get(username=username)
            thing = Thing.objects.filter(pk=thingId)

            if user not in thing.wish.all():
                thing.wish.add(user)
                thing.wish_count = thing.wish_count +1
                thing.save()
    except Thing.DoesNotExist:
        utils.log_error(request, '操作失败')
        return APIResponse(code=1, msg='操作失败')

    serializer = DetailThingSerializer(thing)
    return APIResponse(code=0, msg='操作成功', data=serializer.data)

@api_view(['POST'])
def removeWishUser(request):
    try:
        username = request.data.get('username', -1)
        thingId = request.data.get('thingId', -1)

        if username and thingId:
            user = User.objects.get(username=username)
            thing = Thing.objects.get(pk=thingId)

            if user not in thing.wish.all():
                thing.wish.add(user)
                thing.wish_count +=1
                thing.save()
    except Thing.DoesNotExist:
        utils.log_error(request,'操作失败')
        return APIResponse(code=1, msg='操作失败')

    return APIResponse(code=0, msg='操作成功')


@api_view(['POST'])
@authentication_classes([TokenAuthtication])
def create(request):
    data = request.data.copy()
    if data['user'] is None or data['thing'] is None or data['count'] is None:
        return APIResponse(code=1, msg='参数错误')

    thing = Thing.objects.get(pk=data['thing'])
    count = data['count']
    if thing.repertory < int(count):
        return APIResponse(code=1, msg='库存不足')

    create_time = datetime.datetime.now()
    data['create_time'] = create_time
    data['order_number'] = str(utils.get_timestamp())
    data['status'] = '2'
    serializer = OrderSerializer(data=data)
    if serializer.is_valid():
        serializer.save()
        thing.repertory -= int(count)
        thing.save()
        return APIResponse(code=0, msg='操作成功', data=serializer.data)
    else:
        print(serializer.errors)
        return APIResponse(code=0, msg='创建失败')

















