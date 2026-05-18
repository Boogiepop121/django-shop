from myapp.models import Payment
from myapp.serializers import PaymentSerializer
from myapp.views.common import admin_create_view, admin_delete_view, admin_list_view, admin_update_view


list_api = admin_list_view(Payment, PaymentSerializer)
create = admin_create_view(PaymentSerializer)
update = admin_update_view(Payment, PaymentSerializer)
delete = admin_delete_view(Payment)
