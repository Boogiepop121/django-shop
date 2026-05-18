from myapp.models import Delivery
from myapp.serializers import DeliverySerializer
from myapp.views.common import admin_create_view, admin_delete_view, admin_list_view, admin_update_view
from myapp.views.index.delivery import ship


list_api = admin_list_view(Delivery, DeliverySerializer)
create = admin_create_view(DeliverySerializer)
update = admin_update_view(Delivery, DeliverySerializer)
delete = admin_delete_view(Delivery)
