from myapp.models import SeckillActivity, SeckillOrder
from myapp.serializers import SeckillActivitySerializer, SeckillOrderSerializer
from myapp.views.common import admin_create_view, admin_delete_view, admin_list_view, admin_update_view


list_api = admin_list_view(SeckillActivity, SeckillActivitySerializer)
create = admin_create_view(SeckillActivitySerializer)
update = admin_update_view(SeckillActivity, SeckillActivitySerializer)
delete = admin_delete_view(SeckillActivity)
order_list = admin_list_view(SeckillOrder, SeckillOrderSerializer)
