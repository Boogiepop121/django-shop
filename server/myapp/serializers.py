from rest_framework import serializers

from myapp.models import Thing, Classification, Tag, User, Comment, Record, LoginLog, Order, OrderLog, OpLog, Banner, \
    Ad, Notice, ErrorLog, Address, Cart, Payment, Delivery, Coupon, UserCoupon, ScoreLog, ScoreProduct, \
    ScoreExchange, SeckillActivity, SeckillOrder, GroupBuyActivity, GroupBuyTeam, GroupBuyMember, Refund, \
    Question, Answer, Compare, StockLog, Role, Permission, UserRole, RolePermission, Message


class ThingSerializer(serializers.ModelSerializer):
    # 额外字段
    classification_title = serializers.ReadOnlyField(source='classification.title')

    class Meta:
        model = Thing
        fields = '__all__'

class DetailThingSerializer(serializers.ModelSerializer):
    # 额外字段
    classification_title = serializers.ReadOnlyField(source='classification.title')

    class Meta:
        model = Thing
        # 排除多对多字段
        exclude = ('wish', 'collect',)

class UpdateThingSerializer(serializers.ModelSerializer):
    # 额外字段,外键的title值
    classification_title = serializers.ReadOnlyField(source='classification.title')

    class Meta:
        model = Thing
        # 排除多对多字段
        exclude = ('wish', 'collect',)

class ListThingSerializer(serializers.ModelSerializer):
    # 额外字段
    classification_title = serializers.ReadOnlyField(source='classification.title')

    class Meta:
        model = Thing
        # 排除字段
        exclude = ('wish', 'collect', 'description',)


class ClassificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Classification
        fields = '__all__'


class TagSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tag
        fields = '__all__'


class UserSerializer(serializers.ModelSerializer):
    create_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)

    class Meta:
        model = User
        fields = '__all__'
        # exclude = ('password',)


class CommentSerializer(serializers.ModelSerializer):
    comment_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    reply_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    # 额外字段
    title = serializers.ReadOnlyField(source='thing.title')
    username = serializers.ReadOnlyField(source='user.username')

    class Meta:
        model = Comment
        fields = '__all__'


class RecordSerializer(serializers.ModelSerializer):
    class Meta:
        model = Record
        fields = '__all__'


class LoginLogSerializer(serializers.ModelSerializer):
    log_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)

    class Meta:
        model = LoginLog
        fields = '__all__'


class OpLogSerializer(serializers.ModelSerializer):
    re_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)

    class Meta:
        model = OpLog
        fields = '__all__'


class ErrorLogSerializer(serializers.ModelSerializer):
    log_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)

    class Meta:
        model = ErrorLog
        fields = '__all__'


class OrderSerializer(serializers.ModelSerializer):
    order_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    expect_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    return_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    # extra
    username = serializers.ReadOnlyField(source='user.username')
    title = serializers.ReadOnlyField(source='thing.title')
    price = serializers.ReadOnlyField(source='thing.price')
    cover = serializers.FileField(source='thing.cover', required=False)

    class Meta:
        model = Order
        fields = '__all__'


class OrderLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderLog
        fields = '__all__'


class BannerSerializer(serializers.ModelSerializer):
    create_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    # extra
    title = serializers.ReadOnlyField(source='thing.title')

    class Meta:
        model = Banner
        fields = '__all__'


class AdSerializer(serializers.ModelSerializer):
    create_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)

    class Meta:
        model = Ad
        fields = '__all__'


class NoticeSerializer(serializers.ModelSerializer):
    create_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)

    class Meta:
        model = Notice
        fields = '__all__'


class AddressSerializer(serializers.ModelSerializer):
    create_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)

    class Meta:
        model = Address
        fields = '__all__'


class CartSerializer(serializers.ModelSerializer):
    create_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    update_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    title = serializers.ReadOnlyField(source='thing.title')
    price = serializers.ReadOnlyField(source='thing.price')
    cover = serializers.FileField(source='thing.cover', required=False)
    repertory = serializers.ReadOnlyField(source='thing.repertory')

    class Meta:
        model = Cart
        fields = '__all__'


class PaymentSerializer(serializers.ModelSerializer):
    create_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    pay_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    order_number = serializers.ReadOnlyField(source='order.order_number')
    username = serializers.ReadOnlyField(source='user.username')

    class Meta:
        model = Payment
        fields = '__all__'


class DeliverySerializer(serializers.ModelSerializer):
    create_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    ship_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    receive_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    order_number = serializers.ReadOnlyField(source='order.order_number')

    class Meta:
        model = Delivery
        fields = '__all__'


class CouponSerializer(serializers.ModelSerializer):
    create_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    start_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    end_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)

    class Meta:
        model = Coupon
        fields = '__all__'


class UserCouponSerializer(serializers.ModelSerializer):
    receive_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    use_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    title = serializers.ReadOnlyField(source='coupon.title')
    threshold_amount = serializers.ReadOnlyField(source='coupon.threshold_amount')
    discount_amount = serializers.ReadOnlyField(source='coupon.discount_amount')

    class Meta:
        model = UserCoupon
        fields = '__all__'


class ScoreLogSerializer(serializers.ModelSerializer):
    create_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)

    class Meta:
        model = ScoreLog
        fields = '__all__'


class ScoreProductSerializer(serializers.ModelSerializer):
    create_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)

    class Meta:
        model = ScoreProduct
        fields = '__all__'


class ScoreExchangeSerializer(serializers.ModelSerializer):
    create_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    username = serializers.ReadOnlyField(source='user.username')
    product_title = serializers.ReadOnlyField(source='product.title')

    class Meta:
        model = ScoreExchange
        fields = '__all__'


class SeckillActivitySerializer(serializers.ModelSerializer):
    create_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    start_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    end_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    thing_title = serializers.ReadOnlyField(source='thing.title')

    class Meta:
        model = SeckillActivity
        fields = '__all__'


class SeckillOrderSerializer(serializers.ModelSerializer):
    create_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    username = serializers.ReadOnlyField(source='user.username')
    activity_title = serializers.ReadOnlyField(source='activity.title')

    class Meta:
        model = SeckillOrder
        fields = '__all__'


class GroupBuyActivitySerializer(serializers.ModelSerializer):
    create_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    thing_title = serializers.ReadOnlyField(source='thing.title')

    class Meta:
        model = GroupBuyActivity
        fields = '__all__'


class GroupBuyTeamSerializer(serializers.ModelSerializer):
    create_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    expire_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    activity_title = serializers.ReadOnlyField(source='activity.title')
    leader_name = serializers.ReadOnlyField(source='leader.username')

    class Meta:
        model = GroupBuyTeam
        fields = '__all__'


class GroupBuyMemberSerializer(serializers.ModelSerializer):
    create_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    username = serializers.ReadOnlyField(source='user.username')

    class Meta:
        model = GroupBuyMember
        fields = '__all__'


class RefundSerializer(serializers.ModelSerializer):
    create_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    audit_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    order_number = serializers.ReadOnlyField(source='order.order_number')
    username = serializers.ReadOnlyField(source='user.username')

    class Meta:
        model = Refund
        fields = '__all__'


class QuestionSerializer(serializers.ModelSerializer):
    create_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    username = serializers.ReadOnlyField(source='user.username')
    thing_title = serializers.ReadOnlyField(source='thing.title')

    class Meta:
        model = Question
        fields = '__all__'


class AnswerSerializer(serializers.ModelSerializer):
    create_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    username = serializers.ReadOnlyField(source='user.username')

    class Meta:
        model = Answer
        fields = '__all__'


class CompareSerializer(serializers.ModelSerializer):
    create_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    title = serializers.ReadOnlyField(source='thing.title')
    price = serializers.ReadOnlyField(source='thing.price')
    cover = serializers.FileField(source='thing.cover', required=False)
    repertory = serializers.ReadOnlyField(source='thing.repertory')
    score = serializers.ReadOnlyField(source='thing.score')

    class Meta:
        model = Compare
        fields = '__all__'


class StockLogSerializer(serializers.ModelSerializer):
    create_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    thing_title = serializers.ReadOnlyField(source='thing.title')
    operator_name = serializers.ReadOnlyField(source='operator.username')

    class Meta:
        model = StockLog
        fields = '__all__'


class RoleSerializer(serializers.ModelSerializer):
    create_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)

    class Meta:
        model = Role
        fields = '__all__'


class PermissionSerializer(serializers.ModelSerializer):
    create_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)

    class Meta:
        model = Permission
        fields = '__all__'


class UserRoleSerializer(serializers.ModelSerializer):
    create_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    username = serializers.ReadOnlyField(source='user.username')
    role_name = serializers.ReadOnlyField(source='role.name')

    class Meta:
        model = UserRole
        fields = '__all__'


class RolePermissionSerializer(serializers.ModelSerializer):
    create_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    role_name = serializers.ReadOnlyField(source='role.name')
    permission_name = serializers.ReadOnlyField(source='permission.name')

    class Meta:
        model = RolePermission
        fields = '__all__'


class MessageSerializer(serializers.ModelSerializer):
    create_time = serializers.DateTimeField(format='%Y-%m-%d %H:%M:%S', required=False)
    username = serializers.ReadOnlyField(source='user.username')

    class Meta:
        model = Message
        fields = '__all__'
