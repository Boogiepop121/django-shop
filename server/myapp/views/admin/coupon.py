from myapp.models import Coupon, UserCoupon
from myapp.serializers import CouponSerializer, UserCouponSerializer
from myapp.views.common import admin_create_view, admin_delete_view, admin_list_view, admin_update_view


list_api = admin_list_view(Coupon, CouponSerializer)
create = admin_create_view(CouponSerializer)
update = admin_update_view(Coupon, CouponSerializer)
delete = admin_delete_view(Coupon)
user_coupon_list = admin_list_view(UserCoupon, UserCouponSerializer, '-receive_time')
