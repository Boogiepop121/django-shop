import datetime

from rest_framework.decorators import api_view, authentication_classes

from myapp import utils
from myapp.auth.authentication import TokenAuthtication
from myapp.handler import APIResponse
from myapp.models import GroupBuyActivity, GroupBuyMember, GroupBuyTeam, Order
from myapp.serializers import GroupBuyActivitySerializer, GroupBuyMemberSerializer, GroupBuyTeamSerializer


@api_view(['GET'])
def list_api(request):
    queryset = GroupBuyActivity.objects.all().order_by('-create_time')
    return APIResponse(code=0, msg='查询成功', data=GroupBuyActivitySerializer(queryset, many=True).data)


@api_view(['GET'])
def team_list(request):
    activity_id = request.GET.get('activityId')
    queryset = GroupBuyTeam.objects.all()
    if activity_id:
        queryset = queryset.filter(activity=activity_id)
    return APIResponse(code=0, msg='查询成功', data=GroupBuyTeamSerializer(queryset.order_by('-create_time'), many=True).data)


@api_view(['POST'])
@authentication_classes([TokenAuthtication])
def start(request):
    user_id = request.data.get('user') or request.data.get('userId')
    activity_id = request.data.get('activity') or request.data.get('activityId')
    if not user_id or not activity_id:
        return APIResponse(code=1, msg='参数错误')
    try:
        activity = GroupBuyActivity.objects.get(pk=activity_id, status='0')
    except GroupBuyActivity.DoesNotExist:
        return APIResponse(code=1, msg='拼团活动不存在')
    order = Order.objects.create(order_number=str(utils.get_timestamp()), user_id=user_id, thing=activity.thing,
                                 count=1, status='1', total_amount=activity.group_price, pay_amount=activity.group_price)
    team = GroupBuyTeam.objects.create(activity=activity, leader_id=user_id,
                                       expire_time=datetime.datetime.now() + datetime.timedelta(hours=activity.valid_hours))
    member = GroupBuyMember.objects.create(team=team, user_id=user_id, order=order)
    return APIResponse(code=0, msg='开团成功', data={'team': GroupBuyTeamSerializer(team).data, 'member': GroupBuyMemberSerializer(member).data})


@api_view(['POST'])
@authentication_classes([TokenAuthtication])
def join(request):
    user_id = request.data.get('user') or request.data.get('userId')
    team_id = request.data.get('team') or request.data.get('teamId')
    if not user_id or not team_id:
        return APIResponse(code=1, msg='参数错误')
    try:
        team = GroupBuyTeam.objects.get(pk=team_id, status='0')
    except GroupBuyTeam.DoesNotExist:
        return APIResponse(code=1, msg='拼团不存在或已结束')
    if team.expire_time and team.expire_time.replace(tzinfo=None) < datetime.datetime.now():
        team.status = '2'
        team.save()
        return APIResponse(code=1, msg='拼团已过期')
    if GroupBuyMember.objects.filter(team=team, user=user_id).exists():
        return APIResponse(code=1, msg='已加入该拼团')
    order = Order.objects.create(order_number=str(utils.get_timestamp()), user_id=user_id, thing=team.activity.thing,
                                 count=1, status='1', total_amount=team.activity.group_price, pay_amount=team.activity.group_price)
    member = GroupBuyMember.objects.create(team=team, user_id=user_id, order=order)
    if team.team_member.count() >= team.activity.people_count:
        team.status = '1'
        team.save()
    return APIResponse(code=0, msg='参团成功', data=GroupBuyMemberSerializer(member).data)
