from myapp.models import Refund
from myapp.serializers import RefundSerializer
from myapp.views.common import admin_create_view, admin_delete_view, admin_list_view, admin_update_view
from myapp.views.index.refund import audit


list_api = admin_list_view(Refund, RefundSerializer)
create = admin_create_view(RefundSerializer)
update = admin_update_view(Refund, RefundSerializer)
delete = admin_delete_view(Refund)
