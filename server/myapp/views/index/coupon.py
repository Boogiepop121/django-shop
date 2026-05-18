import datetime

from rest_framework.decorators import api_view, authentication_classes

from myapp.auth.authentication import TokenAuthtication
from myapp.handler import APIResponse
from myapp.models import Coupon, UserCoupon
from myapp.serializers import CouponSerializer, UserCouponSerializer


@api_view(['GET'])
def list_api(request):
    queryset = Coupon.objects.all().order_by('-create_time')
    serializer = CouponSerializer(queryset, many=True)
    return APIResponse(code=0, msg='查询成功', data=serializer.data)


@api_view(['GET'])
def my_coupons(request):
    user_id = request.GET.get('userId', -1)
    status = request.GET.get('status')
    queryset = UserCoupon.objects.filter(user=user_id)
    if status:
        queryset = queryset.filter(status=status)
    serializer = UserCouponSerializer(queryset.order_by('-receive_time'), many=True)
    return APIResponse(code=0, msg='查询成功', data=serializer.data)


@api_view(['POST'])
@authentication_classes([TokenAuthtication])
def receive(request):
    user_id = request.data.get('user') or request.data.get('userId')
    coupon_id = request.data.get('coupon') or request.data.get('couponId')
    if not user_id or not coupon_id:
        return APIResponse(code=1, msg='参数错误')
    try:
        coupon = Coupon.objects.get(pk=coupon_id, status='0')
    except Coupon.DoesNotExist:
        return APIResponse(code=1, msg='优惠券不存在或已禁用')
    now = datetime.datetime.now()
    if coupon.start_time and coupon.start_time.replace(tzinfo=None) > now:
        return APIResponse(code=1, msg='优惠券未开始')
    if coupon.end_time and coupon.end_time.replace(tzinfo=None) < now:
        return APIResponse(code=1, msg='优惠券已过期')
    if coupon.total_count and coupon.received_count >= coupon.total_count:
        return APIResponse(code=1, msg='优惠券已领完')
    user_coupon, created = UserCoupon.objects.get_or_create(user_id=user_id, coupon=coupon)
    if not created:
        return APIResponse(code=1, msg='已领取过该优惠券')
    coupon.received_count += 1
    coupon.save()
    return APIResponse(code=0, msg='领取成功', data=UserCouponSerializer(user_coupon).data)
