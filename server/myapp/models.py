from django.db import models


ORDER_STATUS_CHOICES = (
    ('1', '待支付'),
    ('2', '已支付'),
    ('3', '待发货'),
    ('4', '待收货'),
    ('5', '已完成'),
    ('6', '售后中'),
    ('7', '已取消'),
)


class User(models.Model):
    GENDER_CHOICES = (
        ('M', '男'),
        ('F', '女'),
    )
    ROLE_CHOICES = (
        ('0', '管理员'),
        ('1', '普通用户'),
    )
    STATUS_CHOICES = (
        ('0', '正常'),
        ('1', '封号'),
    )
    id = models.BigAutoField(primary_key=True)
    username = models.CharField(max_length=50, null=True)
    password = models.CharField(max_length=50, null=True)
    role = models.CharField(max_length=2, blank=True, null=True)
    status = models.CharField(max_length=1, choices=STATUS_CHOICES, default='0')
    nickname = models.CharField(blank=True, null=True, max_length=20)
    avatar = models.FileField(upload_to='avatar/', null=True)
    mobile = models.CharField(max_length=13, blank=True, null=True)
    email = models.CharField(max_length=50, blank=True, null=True)
    gender = models.CharField(max_length=1, choices=GENDER_CHOICES, blank=True, null=True)
    description = models.TextField(max_length=200, null=True)
    create_time = models.DateTimeField(auto_now_add=True, null=True)
    score = models.IntegerField(default=0, blank=True, null=True)
    push_email = models.CharField(max_length=40, blank=True, null=True)
    push_switch = models.BooleanField(blank=True, null=True, default=False)
    admin_token = models.CharField(max_length=32, blank=True, null=True)
    token = models.CharField(max_length=32, blank=True, null=True)

    class Meta:
        db_table = "b_user"


class Tag(models.Model):
    id = models.BigAutoField(primary_key=True)
    title = models.CharField(max_length=100, blank=True, null=True)
    create_time = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        db_table = "b_tag"


class Classification(models.Model):
    list_display = ("title", "id")
    id = models.BigAutoField(primary_key=True)
    title = models.CharField(max_length=100, blank=True, null=True)
    create_time = models.DateTimeField(auto_now_add=True, null=True)

    def __str__(self):
        return self.title

    class Meta:
        db_table = "b_classification"


class Thing(models.Model):
    STATUS_CHOICES = (
        ('0', '上架'),
        ('1', '下架'),
    )
    id = models.BigAutoField(primary_key=True)
    classification = models.ForeignKey(Classification, on_delete=models.CASCADE, blank=True, null=True,
                                       related_name='classification_thing')
    tag = models.ManyToManyField(Tag, blank=True)
    title = models.CharField(max_length=100, blank=True, null=True)
    cover = models.ImageField(upload_to='cover/', null=True)
    description = models.TextField(max_length=1000, blank=True, null=True)
    price = models.CharField(max_length=50, blank=True, null=True)
    status = models.CharField(max_length=1, choices=STATUS_CHOICES, default='0')
    repertory = models.IntegerField(default=0)
    score = models.IntegerField(default=0)
    create_time = models.DateTimeField(auto_now_add=True, null=True)
    pv = models.IntegerField(default=0)
    recommend_count = models.IntegerField(default=0)
    wish = models.ManyToManyField(User, blank=True, related_name="wish_things")
    wish_count = models.IntegerField(default=0)
    collect = models.ManyToManyField(User, blank=True, related_name="collect_things")
    collect_count = models.IntegerField(default=0)

    class Meta:
            db_table = "b_thing"


class Comment(models.Model):
    id = models.BigAutoField(primary_key=True)
    content = models.CharField(max_length=200, blank=True, null=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, related_name='user_comment')
    thing = models.ForeignKey(Thing, on_delete=models.CASCADE, null=True, related_name='thing_comment')
    comment_time = models.DateTimeField(auto_now_add=True, null=True)
    like_count = models.IntegerField(default=0)
    rating = models.IntegerField(default=5)
    images = models.CharField(max_length=1000, blank=True, null=True)
    append_content = models.CharField(max_length=500, blank=True, null=True)
    reply_content = models.CharField(max_length=500, blank=True, null=True)
    reply_time = models.DateTimeField(null=True, blank=True)

    class Meta:
        db_table = "b_comment"


class Record(models.Model):
    id = models.BigAutoField(primary_key=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, related_name='user_record')
    thing = models.ForeignKey(Thing, on_delete=models.CASCADE, null=True, related_name='thing_record')
    title = models.CharField(max_length=100, blank=True, null=True)
    classification = models.ForeignKey(Classification, on_delete=models.CASCADE, null=True,
                                       related_name='classification')
    record_time = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        db_table = "b_record"


class LoginLog(models.Model):
    id = models.BigAutoField(primary_key=True)
    username = models.CharField(max_length=50, blank=True, null=True)
    ip = models.CharField(max_length=100, blank=True, null=True)
    ua = models.CharField(max_length=200, blank=True, null=True)
    log_time = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        db_table = "b_login_log"


class OpLog(models.Model):
    id = models.BigAutoField(primary_key=True)
    re_ip = models.CharField(max_length=100, blank=True, null=True)
    re_time = models.DateTimeField(auto_now_add=True, null=True)
    re_url = models.CharField(max_length=200, blank=True, null=True)
    re_method = models.CharField(max_length=10, blank=True, null=True)
    re_content = models.CharField(max_length=200, blank=True, null=True)
    access_time = models.CharField(max_length=10, blank=True, null=True)

    class Meta:
        db_table = "b_op_log"


class ErrorLog(models.Model):
    id = models.BigAutoField(primary_key=True)
    ip = models.CharField(max_length=100, blank=True, null=True)
    url = models.CharField(max_length=200, blank=True, null=True)
    method = models.CharField(max_length=10, blank=True, null=True)
    content = models.CharField(max_length=200, blank=True, null=True)
    log_time = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        db_table = "b_error_log"


class Order(models.Model):
    id = models.BigAutoField(primary_key=True)
    order_number = models.CharField(max_length=13, blank=True, null=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, related_name='user_order')
    thing = models.ForeignKey(Thing, on_delete=models.CASCADE, null=True, related_name='thing_order')
    count = models.IntegerField(default=0)
    status = models.CharField(max_length=2, choices=ORDER_STATUS_CHOICES, blank=True, null=True)
    order_time = models.DateTimeField(auto_now_add=True, null=True)
    pay_time = models.DateTimeField(null=True, blank=True)
    receiver_name = models.CharField(max_length=20, blank=True, null=True)
    receiver_address = models.CharField(max_length=50, blank=True, null=True)
    receiver_phone = models.CharField(max_length=20, blank=True, null=True)
    remark = models.CharField(max_length=30, blank=True, null=True)
    total_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    discount_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    pay_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    delayed = models.BooleanField(default=False)
    expect_time = models.DateTimeField(null=True, blank=True)
    return_time = models.DateTimeField(null=True, blank=True)

    class Meta:
        db_table = "b_order"


class OrderLog(models.Model):
    id = models.BigAutoField(primary_key=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, related_name='user_order_log')
    thing = models.ForeignKey(Thing, on_delete=models.CASCADE, null=True, related_name='thing_order_log')
    action = models.CharField(max_length=2, blank=True, null=True)
    log_time = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        db_table = "b_order_log"


class Banner(models.Model):
    id = models.BigAutoField(primary_key=True)
    image = models.ImageField(upload_to='banner/', null=True)
    thing = models.ForeignKey(Thing, on_delete=models.CASCADE, null=True, related_name='thing_banner')
    create_time = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        db_table = "b_banner"


class Ad(models.Model):
    id = models.BigAutoField(primary_key=True)
    image = models.ImageField(upload_to='ad/', null=True)
    link = models.CharField(max_length=500, blank=True, null=True)
    create_time = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        db_table = "b_ad"


class Notice(models.Model):
    id = models.BigAutoField(primary_key=True)
    title = models.CharField(max_length=100, blank=True, null=True)
    content = models.CharField(max_length=1000, blank=True, null=True)
    create_time = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        db_table = "b_notice"


class Address(models.Model):
    id = models.BigAutoField(primary_key=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, related_name='user_address')
    name = models.CharField(max_length=100, blank=True, null=True)
    mobile = models.CharField(max_length=30, blank=True, null=True)
    desc = models.CharField(max_length=300, blank=True, null=True)
    default = models.BooleanField(blank=True, null=True, default=False)  # 是否默认地址
    create_time = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        db_table = "b_address"


class Cart(models.Model):
    id = models.BigAutoField(primary_key=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, related_name='user_cart')
    thing = models.ForeignKey(Thing, on_delete=models.CASCADE, null=True, related_name='thing_cart')
    count = models.IntegerField(default=1)
    selected = models.BooleanField(default=True)
    create_time = models.DateTimeField(auto_now_add=True, null=True)
    update_time = models.DateTimeField(auto_now=True, null=True)

    class Meta:
        db_table = "b_cart"
        unique_together = ('user', 'thing')


class Payment(models.Model):
    STATUS_CHOICES = (('0', '待支付'), ('1', '支付成功'), ('2', '支付失败'), ('3', '已退款'))
    METHOD_CHOICES = (('balance', '余额支付'), ('wechat', '微信支付'), ('alipay', '支付宝'))
    id = models.BigAutoField(primary_key=True)
    payment_number = models.CharField(max_length=32, blank=True, null=True)
    order = models.ForeignKey(Order, on_delete=models.CASCADE, null=True, related_name='order_payment')
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, related_name='user_payment')
    method = models.CharField(max_length=20, choices=METHOD_CHOICES, default='balance')
    amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    status = models.CharField(max_length=2, choices=STATUS_CHOICES, default='0')
    pay_time = models.DateTimeField(null=True, blank=True)
    create_time = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        db_table = "b_payment"


class Delivery(models.Model):
    STATUS_CHOICES = (('0', '待发货'), ('1', '已发货'), ('2', '已签收'))
    id = models.BigAutoField(primary_key=True)
    order = models.OneToOneField(Order, on_delete=models.CASCADE, null=True, related_name='delivery')
    company = models.CharField(max_length=100, blank=True, null=True)
    tracking_no = models.CharField(max_length=100, blank=True, null=True)
    status = models.CharField(max_length=2, choices=STATUS_CHOICES, default='0')
    ship_time = models.DateTimeField(null=True, blank=True)
    receive_time = models.DateTimeField(null=True, blank=True)
    remark = models.CharField(max_length=200, blank=True, null=True)
    create_time = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        db_table = "b_delivery"


class Coupon(models.Model):
    STATUS_CHOICES = (('0', '启用'), ('1', '禁用'))
    id = models.BigAutoField(primary_key=True)
    title = models.CharField(max_length=100, blank=True, null=True)
    coupon_type = models.CharField(max_length=20, default='full_reduce')
    threshold_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    discount_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    total_count = models.IntegerField(default=0)
    received_count = models.IntegerField(default=0)
    start_time = models.DateTimeField(null=True, blank=True)
    end_time = models.DateTimeField(null=True, blank=True)
    status = models.CharField(max_length=2, choices=STATUS_CHOICES, default='0')
    create_time = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        db_table = "b_coupon"


class UserCoupon(models.Model):
    STATUS_CHOICES = (('0', '未使用'), ('1', '已使用'), ('2', '已过期'))
    id = models.BigAutoField(primary_key=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, related_name='user_coupon')
    coupon = models.ForeignKey(Coupon, on_delete=models.CASCADE, null=True, related_name='coupon_user')
    order = models.ForeignKey(Order, on_delete=models.SET_NULL, null=True, blank=True, related_name='order_coupon')
    status = models.CharField(max_length=2, choices=STATUS_CHOICES, default='0')
    receive_time = models.DateTimeField(auto_now_add=True, null=True)
    use_time = models.DateTimeField(null=True, blank=True)

    class Meta:
        db_table = "b_user_coupon"
        unique_together = ('user', 'coupon')


class ScoreLog(models.Model):
    id = models.BigAutoField(primary_key=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, related_name='user_score_log')
    score = models.IntegerField(default=0)
    action = models.CharField(max_length=50, blank=True, null=True)
    description = models.CharField(max_length=200, blank=True, null=True)
    create_time = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        db_table = "b_score_log"


class ScoreProduct(models.Model):
    STATUS_CHOICES = (('0', '上架'), ('1', '下架'))
    id = models.BigAutoField(primary_key=True)
    title = models.CharField(max_length=100, blank=True, null=True)
    cover = models.ImageField(upload_to='score_product/', null=True, blank=True)
    score = models.IntegerField(default=0)
    stock = models.IntegerField(default=0)
    description = models.TextField(max_length=1000, blank=True, null=True)
    status = models.CharField(max_length=2, choices=STATUS_CHOICES, default='0')
    create_time = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        db_table = "b_score_product"


class ScoreExchange(models.Model):
    STATUS_CHOICES = (('0', '待处理'), ('1', '已完成'), ('2', '已取消'))
    id = models.BigAutoField(primary_key=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, related_name='user_score_exchange')
    product = models.ForeignKey(ScoreProduct, on_delete=models.CASCADE, null=True, related_name='product_exchange')
    score = models.IntegerField(default=0)
    status = models.CharField(max_length=2, choices=STATUS_CHOICES, default='0')
    create_time = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        db_table = "b_score_exchange"


class SeckillActivity(models.Model):
    STATUS_CHOICES = (('0', '未开始'), ('1', '进行中'), ('2', '已结束'), ('3', '已关闭'))
    id = models.BigAutoField(primary_key=True)
    title = models.CharField(max_length=100, blank=True, null=True)
    thing = models.ForeignKey(Thing, on_delete=models.CASCADE, null=True, related_name='thing_seckill')
    seckill_price = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    stock = models.IntegerField(default=0)
    limit_count = models.IntegerField(default=1)
    start_time = models.DateTimeField(null=True, blank=True)
    end_time = models.DateTimeField(null=True, blank=True)
    status = models.CharField(max_length=2, choices=STATUS_CHOICES, default='0')
    create_time = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        db_table = "b_seckill_activity"


class SeckillOrder(models.Model):
    id = models.BigAutoField(primary_key=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, related_name='user_seckill_order')
    activity = models.ForeignKey(SeckillActivity, on_delete=models.CASCADE, null=True, related_name='activity_order')
    order = models.ForeignKey(Order, on_delete=models.SET_NULL, null=True, blank=True, related_name='order_seckill')
    count = models.IntegerField(default=1)
    create_time = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        db_table = "b_seckill_order"


class GroupBuyActivity(models.Model):
    STATUS_CHOICES = (('0', '启用'), ('1', '禁用'))
    id = models.BigAutoField(primary_key=True)
    title = models.CharField(max_length=100, blank=True, null=True)
    thing = models.ForeignKey(Thing, on_delete=models.CASCADE, null=True, related_name='thing_groupbuy')
    group_price = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    people_count = models.IntegerField(default=2)
    valid_hours = models.IntegerField(default=24)
    status = models.CharField(max_length=2, choices=STATUS_CHOICES, default='0')
    create_time = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        db_table = "b_group_buy_activity"


class GroupBuyTeam(models.Model):
    STATUS_CHOICES = (('0', '拼团中'), ('1', '已成团'), ('2', '已失败'))
    id = models.BigAutoField(primary_key=True)
    activity = models.ForeignKey(GroupBuyActivity, on_delete=models.CASCADE, null=True, related_name='activity_team')
    leader = models.ForeignKey(User, on_delete=models.CASCADE, null=True, related_name='leader_team')
    status = models.CharField(max_length=2, choices=STATUS_CHOICES, default='0')
    expire_time = models.DateTimeField(null=True, blank=True)
    create_time = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        db_table = "b_group_buy_team"


class GroupBuyMember(models.Model):
    id = models.BigAutoField(primary_key=True)
    team = models.ForeignKey(GroupBuyTeam, on_delete=models.CASCADE, null=True, related_name='team_member')
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, related_name='user_groupbuy_member')
    order = models.ForeignKey(Order, on_delete=models.SET_NULL, null=True, blank=True, related_name='order_groupbuy_member')
    create_time = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        db_table = "b_group_buy_member"
        unique_together = ('team', 'user')


class Refund(models.Model):
    STATUS_CHOICES = (('0', '待审核'), ('1', '审核通过'), ('2', '审核拒绝'), ('3', '已退款'), ('4', '已关闭'))
    TYPE_CHOICES = (('refund', '仅退款'), ('return', '退货退款'))
    id = models.BigAutoField(primary_key=True)
    order = models.ForeignKey(Order, on_delete=models.CASCADE, null=True, related_name='order_refund')
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, related_name='user_refund')
    refund_type = models.CharField(max_length=20, choices=TYPE_CHOICES, default='refund')
    reason = models.CharField(max_length=300, blank=True, null=True)
    proof = models.ImageField(upload_to='refund/', null=True, blank=True)
    amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    status = models.CharField(max_length=2, choices=STATUS_CHOICES, default='0')
    admin_remark = models.CharField(max_length=300, blank=True, null=True)
    create_time = models.DateTimeField(auto_now_add=True, null=True)
    audit_time = models.DateTimeField(null=True, blank=True)

    class Meta:
        db_table = "b_refund"


class Question(models.Model):
    STATUS_CHOICES = (('0', '待回答'), ('1', '已回答'), ('2', '已关闭'))
    id = models.BigAutoField(primary_key=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, related_name='user_question')
    thing = models.ForeignKey(Thing, on_delete=models.CASCADE, null=True, related_name='thing_question')
    content = models.CharField(max_length=300, blank=True, null=True)
    status = models.CharField(max_length=2, choices=STATUS_CHOICES, default='0')
    create_time = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        db_table = "b_question"


class Answer(models.Model):
    id = models.BigAutoField(primary_key=True)
    question = models.ForeignKey(Question, on_delete=models.CASCADE, null=True, related_name='question_answer')
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, related_name='user_answer')
    content = models.CharField(max_length=500, blank=True, null=True)
    like_count = models.IntegerField(default=0)
    create_time = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        db_table = "b_answer"


class Compare(models.Model):
    id = models.BigAutoField(primary_key=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, related_name='user_compare')
    thing = models.ForeignKey(Thing, on_delete=models.CASCADE, null=True, related_name='thing_compare')
    create_time = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        db_table = "b_compare"
        unique_together = ('user', 'thing')


class StockLog(models.Model):
    ACTION_CHOICES = (('in', '入库'), ('out', '出库'), ('adjust', '调整'))
    id = models.BigAutoField(primary_key=True)
    thing = models.ForeignKey(Thing, on_delete=models.CASCADE, null=True, related_name='thing_stock_log')
    action = models.CharField(max_length=20, choices=ACTION_CHOICES, default='adjust')
    quantity = models.IntegerField(default=0)
    before_stock = models.IntegerField(default=0)
    after_stock = models.IntegerField(default=0)
    operator = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='operator_stock_log')
    remark = models.CharField(max_length=200, blank=True, null=True)
    create_time = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        db_table = "b_stock_log"


class Role(models.Model):
    id = models.BigAutoField(primary_key=True)
    name = models.CharField(max_length=50, blank=True, null=True)
    code = models.CharField(max_length=50, blank=True, null=True, unique=True)
    description = models.CharField(max_length=200, blank=True, null=True)
    create_time = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        db_table = "b_role"


class Permission(models.Model):
    TYPE_CHOICES = (('menu', '菜单'), ('button', '按钮'), ('api', '接口'))
    id = models.BigAutoField(primary_key=True)
    name = models.CharField(max_length=50, blank=True, null=True)
    code = models.CharField(max_length=100, blank=True, null=True, unique=True)
    permission_type = models.CharField(max_length=20, choices=TYPE_CHOICES, default='menu')
    path = models.CharField(max_length=200, blank=True, null=True)
    parent = models.ForeignKey('self', on_delete=models.CASCADE, null=True, blank=True, related_name='children')
    create_time = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        db_table = "b_permission"


class UserRole(models.Model):
    id = models.BigAutoField(primary_key=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, related_name='user_role')
    role = models.ForeignKey(Role, on_delete=models.CASCADE, null=True, related_name='role_user')
    create_time = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        db_table = "b_user_role"
        unique_together = ('user', 'role')


class RolePermission(models.Model):
    id = models.BigAutoField(primary_key=True)
    role = models.ForeignKey(Role, on_delete=models.CASCADE, null=True, related_name='role_permission')
    permission = models.ForeignKey(Permission, on_delete=models.CASCADE, null=True, related_name='permission_role')
    create_time = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        db_table = "b_role_permission"
        unique_together = ('role', 'permission')


class Message(models.Model):
    TYPE_CHOICES = (('system', '系统通知'), ('order', '订单通知'), ('coupon', '优惠券通知'), ('refund', '售后通知'))
    id = models.BigAutoField(primary_key=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True, related_name='user_message')
    title = models.CharField(max_length=100, blank=True, null=True)
    content = models.CharField(max_length=1000, blank=True, null=True)
    message_type = models.CharField(max_length=20, choices=TYPE_CHOICES, default='system')
    is_read = models.BooleanField(default=False)
    create_time = models.DateTimeField(auto_now_add=True, null=True)

    class Meta:
        db_table = "b_message"
