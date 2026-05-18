## 电商管理系统（python_shop）后端项目面试完全攻略

> 只要你能流畅回答完本文件里的所有问题，这个项目经历基本不会把你问住。

---

## 一、项目整体 & 架构

### 1.1 项目概览

**Q：先整体介绍一下这个项目吧。**

**A（示例思路）**：

- 做的是一个**电商管理系统**，前台是商城，后台是管理端。
- **前台**：注册登录、商品列表（最新 / 最热 / 推荐）、详情与评论、模糊搜索、心愿单、收藏、我的订单、地址管理、个人信息、消息通知等。
- **后台**：商品管理、分类管理、标签管理、订单管理、用户管理、评论管理、登录日志、操作日志、错误日志、轮播图、广告、公告、系统信息统计。
- **技术栈**：后端 `Python + Django 4.1 + DRF + MySQL`，前端 `Vue + Axios + Ant Design Vue`，前后端完全分离，通过 RESTful API 通信。

**A（真人回答）**：

我做的是一个电商管理系统，整体分前台商城和后台管理两端。前台主要覆盖用户注册登录、商品浏览和搜索、收藏/心愿单、下单以及订单和地址管理；后台侧更偏运营和管理，比如商品/分类/标签/订单/用户/评论的管理，还有登录、操作、错误等日志与一些基础的内容配置（轮播图、广告、公告）。技术上后端用 Django + DRF 搭 REST API，MySQL 做数据存储；前端用 Vue 配 Axios 做联调，整体是完全前后端分离的方式。

---

### 1.2 后端架构设计

**Q：后端整体架构怎么划分的？目录结构、模块划分？**

**关键点**：

- 一个 Django Project：`server`
- 一个主业务 App：`myapp`
- 重要文件/目录：
  - `server/settings.py`：数据库、时区、静态资源、REST 框架和跨域配置
  - `myapp/models.py`：所有业务模型（用户、商品、订单、评论、日志等）
  - `myapp/serializers.py`：对应模型的序列化器
  - `myapp/views/admin/*`：后台接口
  - `myapp/views/index/*`：前台接口
  - `myapp/auth/*`：自定义认证（Token）
  - `myapp/middlewares/LogMiddleware.py`：操作日志中间件
  - `myapp/handler.py`：统一响应封装 `APIResponse`
  - `myapp/utils.py`：工具方法（时间戳、MD5、IP 获取、错误日志等）
  - `myapp/urls.py`：所有业务 URL 路由

**A（真人回答）**：

我这边后端是一个 Django Project 叫 `server`，核心业务都放在一个主 App `myapp` 里。目录上我按“模型/序列化/视图/鉴权/中间件/工具/路由”来拆：数据模型集中在 `models.py`，对外输出的字段和一些展示用的扩展字段放在 `serializers.py`；接口按前台和后台分层放在 `myapp/views/index`、`myapp/views/admin`；鉴权单独抽到 `myapp/auth`，中间件日志放在 `myapp/middlewares`；最后 `myapp/urls.py` 统一把所有路由集中注册，查起来比较快，也方便后期做权限分组。

**Q：前后端分离在这个项目里是怎么体现的？**

- 后端只负责 API，所有 HTML/模板几乎不用。
- 前端 Vue 项目通过 Axios 调 `http://后端地址/myapp/...` 这一套 API。
- 鉴权完全通过 HTTP Header 中的 Token 实现，不依赖 Django Session。
- CORS 配置放在 `settings.py`：
  - `INSTALLED_APPS` 里加了 `corsheaders`
  - `MIDDLEWARE` 中配置 `CorsMiddleware`
  - `CORS_ALLOW_ALL_ORIGINS = True` 等，解决跨域。

**A（真人回答）**：

这个项目基本就是典型的前后端分离：后端不渲染页面，只提供 REST API；前端 Vue 通过 Axios 调接口拿数据渲染。登录态也不靠 Django 的 Session，而是前端把 Token 放到请求头里，后端在 DRF 的认证类里统一校验。因为前端和后端通常不是同域，所以我在 `settings.py` 里配了 `corsheaders`，把跨域这块处理掉，联调会顺很多。

---

## 二、数据库 & 模型设计（MySQL + ORM）

### 2.1 核心模型梳理

**Q：你把哪些核心业务设计成了表？每个表主要字段是什么？**

**核心模型**（都在 `models.py`，表名以 `b_` 开头）：

- **`User`（`b_user`）**：自定义用户表  
  字段：`username/password/role/status/nickname/avatar/mobile/email/gender/description/score/push_email/push_switch/admin_token/token/create_time`  
  用途：前台用户 & 后台管理员统一用一张表，通过 `role` 区分；`admin_token`、`token` 分别用于后台、前台 Token 认证。

- **`Thing`（`b_thing`）**：商品表  
  字段：`title/cover/description/price/status/repertory/score/create_time/pv/recommend_count`  
  关联：
  - `classification = ForeignKey(Classification, related_name='classification_thing')`
  - `tag = ManyToManyField(Tag)`
  - `wish = ManyToManyField(User, related_name='wish_things')`
  - `collect = ManyToManyField(User, related_name='collect_things')`  
  冗余计数：`wish_count/collect_count` 用于列表快速展示。

- **`Classification`（`b_classification`）**：商品分类  
  字段：`title/create_time`，一对多关联商品。

- **`Tag`（`b_tag`）**：标签  
  字段：`title/create_time`，多对多关联商品。

- **`Comment`（`b_comment`）**：评论  
  字段：`content/comment_time/like_count`，外键：`user/thing`。

- **`Order`（`b_order`）**：订单  
  字段：`order_number/user/thing/count/status/order_time/pay_time/receiver_name/receiver_address/receiver_phone/remark`  
  `status` 表示订单状态：`1 未支付，2 已支付，7 订单取消`。

- **`Address`（`b_address`）**：地址  
  字段：`user/name/mobile/desc/default/create_time`。

- 日志相关：
  - `LoginLog`（`b_login_log`）：登录日志，`username/ip/ua/log_time`
  - `OpLog`（`b_op_log`）：操作日志，`re_ip/re_time/re_url/re_method/re_content/access_time`
  - `ErrorLog`（`b_error_log`）：错误日志，`ip/url/method/content/log_time`
  - `OrderLog`（`b_order_log`）：订单行为日志

- 展示相关：
  - `Banner`（`b_banner`）：轮播图，`image/thing/create_time`
  - `Ad`（`b_ad`）：广告图片，`image/link/create_time`
  - `Notice`（`b_notice`）：公告，`title/content/create_time`

**A（真人回答）**：

我建表基本是围绕电商的主链路来做：用户（前台用户和后台管理员统一在一张 `User` 表里，用 `role` 区分），商品 `Thing` 作为核心资源，再配分类 `Classification`（一对多）和标签 `Tag`（多对多）满足运营筛选。交易侧用 `Order` 承载订单信息和状态流转，收货信息单独抽成 `Address` 支持一人多地址和默认地址。围绕可观测性我补了登录/操作/错误/订单行为等日志表，便于排查问题；展示运营层面还有轮播图、广告和公告这些表，方便前台首页做内容投放。

### 2.2 关系 & 业务含义

**Q：分类、标签、收藏这些关系是怎么建模的？为什么这么建？**

- 分类和商品：**1:N**  
  `Thing.classification = ForeignKey(Classification, on_delete=models.CASCADE)`  
  一个分类下有多件商品，一件商品属于一个分类。

- 标签和商品：**M:N**  
  `Thing.tag = ManyToManyField(Tag)`  
  商品可以打多个标签，标签也可以被多个商品使用。

- 用户与心愿单/收藏：**M:N + 冗余计数**  
  `wish = ManyToManyField(User, related_name="wish_things")`  
  `collect = ManyToManyField(User, related_name="collect_things")`  
  同时通过 `wish_count`、`collect_count` 缓存数量，让列表页不用每次 count 多对多表。

**A（真人回答）**：

分类我用的是一对多：一个分类下面会挂很多商品，但商品通常只归属一个主分类，所以 `Thing` 里直接一个 `ForeignKey` 就够了。标签更像“打标”，一个商品可能同时有多个标签，比如“新品/热卖/推荐”，所以用多对多最自然。收藏和心愿单同样是用户和商品的多对多关系；另外我加了 `wish_count/collect_count` 这种冗余计数，主要是为了列表页展示时不需要每次都去 count 多对多关系表，性能和体验会更稳定。

**Q：订单和库存的一致性你是怎么处理的？**

- 下单接口（前台）：`views.index.order.create`
  - 校验 `user`、`thing`、`count` 参数。
  - `Thing.repertory < count` → 返回“库存不足”。
  - 生成 `order_number = utils.get_timestamp()`（毫秒时间戳），订单 `status='2'`（模拟支付成功）后保存。
  - 保存成功后执行 `thing.repertory -= count` 并 `thing.save()`。
- 取消订单接口：`views.index.order.cancel_order`
  - 查询订单存在后，将 `status` 改为 `7`（取消）。
  - 库存加回对应商品（示例代码是 `+1`，真实业务应基于 `order.count`）。
  - 给用户加积分：`order.user.score += 1`。

> 面试时可以主动说明：  
> 「目前是单机 demo，没有显式加事务装饰器，但下单和库存更新写在一个请求内，足够应对基本场景。后期可以用 `transaction.atomic()` 包住下单和库存扣减，避免极端并发问题。」

**A（真人回答）**：

我在下单时会先校验库存是否足够，不够就直接返回；足够的话先创建订单，然后在同一次请求里扣减库存并保存商品。取消订单时把订单状态改成取消，同时把库存加回去。因为这个项目定位是 demo/练习项目，所以没有做很重的并发控制；如果要更严谨，我会把“创建订单 + 扣库存”放进一个事务里，必要时再加行级锁或用乐观锁字段来防止超卖。

---

## 三、序列化 & 视图 & 路由设计（DRF）

### 3.1 Serializer 设计

**Q：序列化层你怎么设计的？有什么考量？**

**重点类（`serializers.py`）**：

- **商品相关**：
  - `ThingSerializer`：完整商品信息，`fields='__all__'`，并加扩展字段 `classification_title = ReadOnlyField(source='classification.title')`。
  - `ListThingSerializer`：列表场景用，`exclude=('wish', 'collect', 'description')` 减小响应体。
  - `DetailThingSerializer`、`UpdateThingSerializer`：去掉多对多字段，便于详情/修改。

- **用户**：
  - `UserSerializer`：`fields='__all__'`，`create_time` 格式化为 `'%Y-%m-%d %H:%M:%S'`。

- **评论**：
  - `CommentSerializer`：
    - 时间字段格式化；
    - 扩展字段：`title = ReadOnlyField(source='thing.title')`，`username = ReadOnlyField(source='user.username')`。

- **订单**：
  - `OrderSerializer`：
    - 格式化 `order_time` 等日期；
    - 扩展字段：`username/title/price/cover`，用于“我的订单”一站式展示。

- 日志 / Banner / Ad / Notice / Address 等也都做了对应 Serializer，并对时间统一格式化。

可以强调：

> 「我把一部分“展示字段”（比如 `classification_title`、评论里的 `username`、订单里的 `title/price/cover`）放在序列化层通过 `ReadOnlyField` 做好，减少前端拼装，降低接口调用数。」

**A（真人回答）**：

序列化我主要遵循“按场景拆”的思路：列表页用精简的 Serializer，避免一次性把大字段（比如商品详情描述、多对多关系）全返回；详情页再用更完整的 Serializer。然后像分类名、订单里的商品标题/封面这种“前端必展示但又不想多请求一次”的字段，我就在 Serializer 里用 `ReadOnlyField(source=...)` 直接做成只读扩展字段，让前端拿到接口响应就能直接渲染，接口调用次数会少很多。

---

### 3.2 视图设计（admin vs index）

**Q：视图这块你是用函数视图还是类视图？为什么？**

- 当前项目使用的是 **函数视图 + 装饰器** 的方式：
  - 使用 `@api_view(['GET'])`、`@api_view(['POST'])`
  - 配合 `@authentication_classes([AdminTokenAuthtication])`、`@authentication_classes([TokenAuthtication])`
- 优点：对于 demo 项目，每个接口逻辑比较轻，用函数视图很直接、清晰。
- 如果后期接口变多、逻辑复杂，可以重构为 `ViewSet + Router`，减少重复代码。

**A（真人回答）**：

我这里主要用的是 DRF 的函数视图配装饰器，因为接口数量虽然不少，但单个接口逻辑相对直观，函数写起来更快也更清晰。权限这块我通过 `@authentication_classes` 直接挂不同的认证类，把前台和后台隔离开。后期如果要工程化一点，比如要做更统一的 CRUD、分页、过滤、权限组合，我会考虑往 `ViewSet + Router` 方向重构，减少重复代码。

**Q：后台/前台商品接口分别长什么样？能说一个例子吗？**

以后台商品管理 `views.admin.thing` 为例：

- `list_api`：
  - 支持 `keyword`（名称模糊）、`c`（分类 ID）、`tag`（标签 ID）三种过滤方式。
  - 根据条件选择不同的 QuerySet，默认按 `create_time` 倒序。
  - 用 `ThingSerializer` 序列化返回。

- `detail`：
  - 根据 `id` 获取商品，不存在时调用 `utils.log_error` 记录错误日志，返回“对象不存在”。

- `create/update/delete`：
  - 都加了后台认证 `AdminTokenAuthtication`。
  - 调用 `isDemoAdminUser` 检查是否为演示账号，是则直接返回“演示账号无法操作”。
  - 用对应 Serializer 做校验、保存，统一用 `APIResponse` 返回结果。

**A（真人回答）**：

我把商品相关接口按前后台拆开：后台主要是管理端的增删改查，所以接口都挂 `ADMINTOKEN` 的认证，并且对演示账号做了写操作保护；前台更多是列表/详情/行为类接口，比如浏览、收藏、心愿单、推荐计数之类，走用户 `TOKEN` 认证。以后台 `admin/thing/list` 为例，它支持关键字、分类、标签过滤，默认按创建时间倒序；详情接口如果查不到会记录错误日志并返回统一的错误响应，整体返回结构也都用 `APIResponse` 保持一致。

---

### 3.3 路由设计

**Q：URL 是怎么组织的？**

`myapp/urls.py` 中统一集中注册，整体风格是：

- **后台管理**：
  - `/admin/overview/count`、`/admin/overview/sysInfo`
  - `/admin/thing/list/detail/create/update/delete`
  - `/admin/order/list/create/update/cancel_order/delay/delete`
  - `/admin/user/...`、`/admin/comment/...`、`/admin/tag/...`、`/admin/loginLog/...`、`/admin/opLog/list`、`/admin/errorLog/list`、`/admin/notice/...` 等

- **前台**：
  - `/index/user/login/register/info/update/updatePwd`
  - `/index/classification/list`、`/index/tag/list`
  - `/index/thing/list/detail/increaseWishCount/addWishUser/removeWishUser/...`
  - `/index/comment/list/listMyComments/create/delete/like`
  - `/index/order/list/create/cancel_order`
  - `/index/address/list/create/update/delete`
  - `/index/notice/list_api`

可以讲的点：

> 「前后台通过 URL 前缀 `/admin`、`/index` 做了清晰分层，所有接口集中在一个 `urls.py`，方便统一管理和查找。」

**A（真人回答）**：

路由我整体按“前台/后台”两套来组织，用 `/index` 和 `/admin` 作为前缀先把边界划清楚，避免混在一起不好维护。然后所有业务路由集中在 `myapp/urls.py` 注册，一方面查接口很方便，另一方面也利于后续做统一的权限策略、接口文档整理或者分模块拆分。

---

## 四、统一响应 & 错误处理

### 4.1 APIResponse 设计

**Q：你提到统一用 APIResponse 封装响应，怎么设计的？**

`myapp/handler.py` 中：

- 继承 DRF 的 `Response`，构造函数强制包装：

```json
{
  "code": 0/其他,
  "msg": "文字描述",
  "data": {...}
}
```

- 视图里统一写法：

```python
return APIResponse(code=0, msg='查询成功', data=serializer.data)
return APIResponse(code=1, msg='对象不存在')
return APIResponse(code=1, msg='参数错误')
```

**A（真人回答）**：

我为了让前端处理更统一，就封装了一个 `APIResponse`，把所有接口的响应都做成固定结构：`code/msg/data`。这样前端基本只要判断 `code` 是否为 0，就能统一处理成功和失败；而且错误提示也能直接用 `msg` 展示，不需要每个页面单独适配返回格式。

**Q：HTTP 状态码 vs 业务码你是怎么取舍的？**

- 当前项目里：
  - HTTP 状态码大部分保持 `200`，错误通过 `code != 0` 表达。
  - 认证失败则通过 DRF 抛异常，HTTP 码会是 `401/403`。
- 优点：前端拦截器只要看 `code` 就行。
- 可以主动补一句优化建议：完全 REST 化的话，可以结合 `4xx/5xx` 使用。

**A（真人回答）**：

这个项目我更偏工程落地：绝大多数业务错误我用 `code` 来表达，HTTP 状态码保持 200，前端拦截器处理会很简单；认证失败这类更“协议层”的问题就交给 DRF 抛异常，走 401/403。要是更严格的 REST 风格，我也认同可以把参数错误、资源不存在这些场景用 4xx 状态码表达，再结合统一的错误体结构一起用。

---

### 4.2 错误日志 log_error

**Q：错误日志是怎么记录的？**

- 公共函数：`utils.log_error(request, content)`：
  - 从 `request` 中取 IP（`HTTP_X_FORWARDED_FOR` / `REMOTE_ADDR`）、URL、HTTP method。
  - 组装成字典：`{'ip': ip, 'method': method, 'url': url, 'content': content}`。
  - 通过 `ErrorLogSerializer` 写入 `b_error_log`。
- 典型使用场景：
  - 对象不存在（`Thing.DoesNotExist`、`Order.DoesNotExist` 等）
  - 参数错误（Serializer 校验失败）

**A（真人回答）**：

我把错误日志做成一个工具函数 `log_error`：当业务里出现“对象查不到”“参数校验失败”这类可预期错误时，除了给前端返回错误信息，我也会把请求的 IP、URL、方法、以及错误内容一起落到 `b_error_log`。这样后台管理端可以直接看错误列表，排查线上问题会更快。

---

## 五、认证 & 权限 & Token 设计

### 5.1 Token 方案

**Q：登录态你是用 Session、JWT 还是自定义 Token？**

- 使用的是 **自定义 Token 字段**：
  - `User` 模型里有 `token`（前台）、`admin_token`（后台）。
  - 用户/管理员登录成功后，生成一个随机 Token（可以用 `utils.md5value(用户名 + 时间戳)`），保存到对应字段，并返回给前端。
  - 前端之后所有请求都把这个 Token 放在请求头中。

**A（真人回答）**：

我这里用的是比较轻量的自定义 Token 方案：用户表里直接存 `token/admin_token` 两个字段，分别服务前台和后台。登录成功后后端生成一个随机 Token 写回数据库，同时返回给前端；前端后续请求把 Token 放到 Header 里，后端在认证类里统一校验。它的好处是实现成本低、联调简单；不足是目前没有做过期和刷新机制，后面要更规范的话可以扩展过期时间或者切到 JWT。

**Q：请求头具体是怎么传 Token 的？**

- 后台接口：`ADMINTOKEN: xxx`
- 前台接口：`TOKEN: xxx`

**A（真人回答）**：

我约定了两套 Header：管理端请求带 `ADMINTOKEN`，前台请求带 `TOKEN`。这样服务端一看请求头就能区分调用方，再配合不同的认证类去查不同字段，逻辑更清晰，也避免前后台 Token 混用。

**Q：后端是用什么机制来校验 Token 的？**

`myapp/auth/authentication.py` 中：

- `AdminTokenAuthtication(BaseAuthentication)`：
  - 从 `request.META["HTTP_ADMINTOKEN"]` 读取 Token。
  - 查 `User.objects.filter(admin_token=adminToken)`。
  - 校验：
    - 必须传 token；
    - 能查到用户；
    - 用户角色必须是管理员/演示账号。
  - 不符合条件时，抛出 `AuthenticationFailed("AUTH_FAIL_END")`。

- `TokenAuthtication(BaseAuthentication)`：
  - 从 `HTTP_TOKEN` 读取 Token。
  - 查 `User.objects.filter(token=token)`。
  - 校验：
    - 必须传 token；
    - 必须查到用户；
    - 角色必须是前台允许的角色。
  - 不符合条件时，抛出 `AuthenticationFailed("AUTH_FAIL_FRONT")`。

可以诚实说：

> 「目前 Token 没有过期机制，是一个简单的长效 Token 方案。后续可以扩展字段加过期时间，或换成 JWT。」

**A（真人回答）**：

校验是在 DRF 的 `BaseAuthentication` 自定义类里做的：我从 `request.META` 里读到 Header 里的 Token，然后去用户表里查对应的 `token/admin_token` 字段，查得到才认为登录有效；同时我会再校验角色，比如后台必须是管理员或演示账号。校验不通过就直接抛 `AuthenticationFailed`，DRF 会返回 401/403，前端也能统一做跳转登录。

---

### 5.2 角色 & 权限控制

**Q：用户角色有哪些？权限怎么控制？**

- `User.role`：
  - 在 `models.py` 中通过枚举区分管理员、普通用户等角色。
- 权限控制：
  - **接口级**：通过不同认证类保证：
    - 后台接口必须带 `ADMINTOKEN`，且角色为管理员 / 演示账号。
    - 前台接口必须带 `TOKEN`，且角色为普通用户。
  - **演示账号保护**：
    - 后台写操作视图中调用 `isDemoAdminUser(request)` 判断当前是演示账号时，直接返回“演示账号无法操作”。
    - 避免线上 demo 环境被随意删除数据。

**A（真人回答）**：

角色我用 `User.role` 来区分，最核心的就是“普通用户”和“管理员/演示管理员”。权限控制我主要做在接口入口：后台接口统一走 `AdminTokenAuthtication`，前台接口走 `TokenAuthtication`，这样天然就把访问边界隔开了。另外为了线上演示不被乱改数据，我对演示管理员账号做了保护，遇到增删改这种写操作直接拦截返回提示。

---

## 六、限流（Throttle）

### 6.1 MyRateThrottle

**Q：限流是怎么实现和使用的？**

- 类在 `myapp/auth/MyRateThrottle.py`：

```python
class MyRateThrottle(AnonRateThrottle):
    THROTTLE_RATES = {"anon": "5/min"}
```

- 实质是继承了 DRF 的 `AnonRateThrottle`，把匿名用户（或者未区分时的 key）限制为 `5/min`。
- 在需要限流的接口上，加注解：

```python
@api_view(['POST'])
@throttle_classes([MyRateThrottle])
def create(request):
    ...
```

- 触发限流时 DRF 会返回 `429 Too Many Requests`，前端根据返回状态给出提示。

说明点：

> 「当前 demo 版本是按匿名限流 + 内存缓存，单机环境下已经够用；多实例部署时可以基于 Redis 作为 throttle cache 做全局限流。」

**A（真人回答）**：

限流我直接复用了 DRF 的 Throttle 机制，自己写了一个 `MyRateThrottle` 继承 `AnonRateThrottle`，把频率配置成 `5/min`。需要防刷的接口（比如评论、下单、登录等）我就用 `@throttle_classes` 挂上去，触发后 DRF 会返回 429。现在 demo 是单机内存缓存就够用；如果要上生产做多实例，我会把 throttle cache 换成 Redis，保证全局一致的限流效果。

---

## 七、日志体系：登录 / 操作 / 错误

### 7.1 登录日志 LoginLog

**Q：登录日志记录了些什么？什么场景会写？**

- `LoginLog` 模型：`username/ip/ua/log_time`。
- 登录成功后，在登录接口中创建一条日志：
  - IP 通过 `utils.get_ip` 获取。
  - UA 通过 `utils.get_ua` 获取。
- 后台有相应的 `loginLog` 列表接口展示记录。

**A（真人回答）**：

登录日志我主要记录“谁在什么时候、从哪里、用什么设备/浏览器”登录过：也就是用户名、IP、UA 和时间。写入时机是在登录成功后立刻落库，这样一方面方便安全审计，另一方面也便于排查用户反馈的“我没登录过/账号异常”等问题。

---

### 7.2 操作日志 OpLog

**Q：操作日志中间件做了什么？**

`myapp/middlewares/LogMiddleware.OpLogs`：

- `process_request`：
  - 记录请求开始时间 `start_time`。
  - 收集 `re_ip/re_method/re_url/re_content` 等基础信息。
- `process_response`：
  - 计算耗时：`access_time = (end_time - start_time) * 1000`（毫秒）。
  - 写入到 `self.data['access_time']`。
  - 写库部分可以通过 `OpLogSerializer` 将每次请求持久化到 `b_op_log`，用于统计/排错（示例中注释掉，方便开发调试）。

你可以说：

> 「这套中间件主要用于后期接入操作审计和接口性能分析，现在 demo 环境下只保留了耗时计算逻辑。」

**A（真人回答）**：

操作日志我用中间件来做，因为它能天然覆盖所有请求。请求进来时我先记录开始时间和一些基础信息，比如 IP、URL、方法和请求体；响应返回时再算出耗时并补齐到日志里。demo 里为了开发调试我把写库部分先注释掉了，但结构已经有了，后面要做操作审计、性能统计或者问题回溯时，直接打开落库就能用。

---

### 7.3 错误日志 ErrorLog

**Q：错误日志是怎么记录的？**

- 统一入口：`utils.log_error(request, content)`，落到 `b_error_log`。
- 业务中遇到对象不存在、参数不合法等情况时调用。
- 后台有专门的 `errorLog` 管理接口查看。

**A（真人回答）**：

错误日志我做成了统一入口：业务里只要判断到异常或关键错误，就调用 `utils.log_error`，把请求上下文和错误内容一起写入 `b_error_log`。后台提供列表接口集中查看，能快速定位某个接口在某个时间段是否出现大量异常，排查效率比只看控制台输出高很多。

---

## 八、核心业务模块细节

### 8.1 商品模块

**Q：商品列表接口有哪些筛选条件？**

- 后台 `admin/thing/list`、前台 `index/thing/list`：
  - `keyword`：按商品标题模糊搜索。
  - `c`：按分类 ID 过滤（通过 `Classification` 反向关系 `classification_thing`）。
  - `tag`：按标签 ID 过滤（通过 `Tag.thing_set`）。
  - 默认按 `create_time` 倒序。

**A（真人回答）**：

商品列表我做了三个最常用的筛选：关键字模糊搜标题、按分类过滤、按标签过滤。这样既能满足前台“搜索/分类导航/标签页”的需求，也能满足后台管理端按条件快速定位商品。默认排序我用创建时间倒序，符合“最新商品优先展示”的常见运营习惯。

**Q：商品的“推荐”“热度”是怎么体现的？**

- 字段：
  - `pv`：浏览量。
  - `recommend_count`：推荐/点赞计数。
- 前台有接口增加推荐计数（如 `increaseRecommendCount`）。
- “热门”“推荐”列表可以通过这些字段排序输出。

**A（真人回答）**：

我把热度和推荐做成两个计数型字段：`pv` 表示浏览量，`recommend_count` 表示推荐/点赞次数。前台会有接口在用户产生行为时去自增这些计数，然后列表页就可以按这些字段排序来做“热门榜/推荐榜”。这种方式实现简单、查询也快，适合这个项目的体量。

---

### 8.2 订单模块

**Q：订单状态流转大致是怎样的？**

- 创建订单（当前 demo 直接视为已支付）：`status = '2'`。
- 用户取消订单：状态改为 `7`，恢复库存，给用户加一点积分。
- 如接入真实支付，可以在此基础上新增：
  - `1`：未支付（下单后，等待支付）
  - `2`：已支付（支付回调确认后）
  - `7`：取消/关闭（超时未支付或用户主动取消）

**A（真人回答）**：

当前版本为了演示流程，我创建订单时直接把状态当作“已支付”保存；用户取消时就把状态改成取消，并把库存加回去。真实支付场景我也预留了状态设计：先下单未支付，收到支付回调后再改为已支付，超时或用户取消就进入关闭/取消状态。这样状态机清晰，后续扩展发货、退款也好接。

---

### 8.3 评论模块

**Q：评论是怎么实现的？有没有做防刷？**

- 表：`Comment`，关联 `User`、`Thing`。
- 序列化时带上用户名和商品标题。
- 前台接口：`index/comment/list`、`create`、`delete`、`like` 等。
- 防刷思路：
  - 可以对 `create` 接口加 `MyRateThrottle` 限流；
  - 也可以在代码层面限制每个用户对同一商品的评论频率。

**A（真人回答）**：

评论我用 `Comment` 表把用户和商品关联起来，前台提供了列表、新增、删除、点赞这些接口，序列化时把用户名和商品标题一起带出来，前端展示更省事。防刷目前主要是“可扩展”的：需要的话我会直接在 `create` 接口挂限流，另外也可以按业务规则做更细的限制，比如同一用户对同一商品在短时间内只能发一次评论。

---

### 8.4 用户 & 地址模块

**Q：用户模块做了哪些事？**

- 注册 / 登录 / 修改资料 / 修改密码。
- 存储头像（`avatar`）、手机号、邮箱、性别、自我介绍。
- 用户积分 `score`：下单、取消订单等场景会调整。
- 推送相关：
  - `push_email`：推送邮箱地址。
  - `push_switch`：是否开启推送开关。

**A（真人回答）**：

用户模块我覆盖了最基本的账户闭环：注册登录、查看/修改个人资料、修改密码。用户信息里除了昵称头像这类展示字段，也有积分 `score` 这种业务字段，方便做简单的激励。推送这块我也留了邮箱和开关字段，后面如果要做订单通知/系统公告邮件推送，数据结构上是能直接承接的。

**Q：地址模块是怎样的？支持默认地址吗？**

- `Address` 表字段：
  - `user/name/mobile/desc/default/create_time`。
- 支持设置 `default=True` 作为默认地址，前端下单时可以优先使用默认地址。

**A（真人回答）**：

地址我做成了独立表，按用户一对多保存收货信息，包括姓名、手机号、详细地址等。默认地址用一个 `default` 字段标记，前端在下单页就可以优先回填默认地址，用户体验会更好；如果要更严谨，也可以在更新默认地址时把同用户其他地址的默认标记同步置为 false。

---

## 九、前端联调 & Axios 拦截器

**Q：前端是怎么跟后端对接的？你这边做了哪些约定？**

- Axios 基础实例设置：
  - `baseURL` 指向后端服务地址。
  - 请求拦截器中：
    - 从浏览器存储读取 `ADMIN_USER_TOKEN` / `USER_TOKEN`。
    - 分别设置到 `config.headers.ADMINTOKEN`、`config.headers.TOKEN`。
- 响应拦截器：
  - 判断 `response.status == 200` 且 `response.data.code in (0, 200)` 当作成功。
  - 其它情况统一 `Promise.reject`，由业务层做统一错误弹窗。

**A（真人回答）**：

联调上我主要做了两个约定：第一是统一的响应结构 `code/msg/data`，这样前端拦截器能把成功/失败集中处理；第二是统一的鉴权头，后台用 `ADMINTOKEN`、前台用 `TOKEN`，前端在请求拦截器里从本地存储取出来自动塞到 Header。这样业务页面基本只关心“调哪个接口”和“拿到 data 怎么渲染”，不用到处写重复的鉴权和错误处理逻辑。

**Q：文件（比如商品封面）上传流程是怎样的？**

- 前端：
  - 使用 Ant Design Vue 的 `Upload` 组件。
  - 手动构造 `FormData`，append 各字段：标题、分类 ID、标签 ID 列表、价格、库存、状态、图片文件。
- 后端：
  - `Thing.cover = ImageField(upload_to='cover/')`；
  - `MEDIA_ROOT` 设置为 `BASE_DIR/upload/`，`MEDIA_URL = '/upload/'`；
  - 保存后数据库里只存相对路径，前端通过 `BASE_URL + cover` 访问图片。

**A（真人回答）**：

上传我走的是标准的表单文件上传：前端用 `Upload` 组件拿到文件后组 `FormData`，把商品字段和图片一起提交；后端模型里 `cover` 用 `ImageField`，存到 `upload/cover/` 目录下。数据库只保存相对路径，前端展示时用后端的基础地址拼出来访问 `MEDIA_URL` 对应的静态资源，这样迁移环境时也更方便配置。

---

## 十、配置 & 运行环境

**Q：说说你的 settings 里有哪些关键配置？**

- `DATABASES`：
  - MySQL，`NAME='python_shop'`，`USER='root'`，`init_command="SET foreign_key_checks = 0;"`。
- 国际化：
  - `LANGUAGE_CODE = 'zh-hans'`
  - `TIME_ZONE = 'Asia/Shanghai'`
  - `USE_TZ = False`
- 静态/媒体：
  - `MEDIA_ROOT = os.path.join(BASE_DIR, 'upload/')`
  - `MEDIA_URL = '/upload/'`
- REST & CORS：
  - `rest_framework`、`corsheaders` 加入 `INSTALLED_APPS`
  - `MIDDLEWARE` 中注册 `CorsMiddleware` 和自定义 `OpLogs`。

**A（真人回答）**：

`settings.py` 我主要关注三块：数据库、静态/媒体资源、以及接口层的 DRF 和跨域。数据库用 MySQL，时区语言按国内环境配成 `zh-hans` 和 `Asia/Shanghai`；媒体文件我把 `MEDIA_ROOT/MEDIA_URL` 配好，保证商品封面这类上传文件能正常访问；另外把 `rest_framework` 和 `corsheaders` 加入应用和中间件，既保证 API 能按 DRF 的方式工作，也让前端跨域联调不被浏览器拦截。

---

## 十一、如何使用这份文档练习

1. **逐条练习**：  
   自己读一小节问题，然后关掉答案，尝试用自己的话完整回答，再对照答案查漏补缺。

2. **串讲项目**：  
   熟悉后，练习用 2–3 分钟串讲整个项目：背景 → 架构 → 核心模块 → 权限与安全 → 日志与限流 → 可改进点。

3. **深挖场景**：  
   刻意挑 2–3 个深度点，比如：
   - Token 设计 & 鉴权
   - 订单 & 库存一致性
   - 日志 & 中间件
   - 限流 & 防刷  
   把这些点讲到“能在白板上写出伪代码”。

