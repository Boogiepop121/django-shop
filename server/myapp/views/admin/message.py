from myapp.models import Message
from myapp.serializers import MessageSerializer
from myapp.views.common import admin_create_view, admin_delete_view, admin_list_view, admin_update_view


list_api = admin_list_view(Message, MessageSerializer)
create = admin_create_view(MessageSerializer)
update = admin_update_view(Message, MessageSerializer)
delete = admin_delete_view(Message)
