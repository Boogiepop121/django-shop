from myapp.models import Compare
from myapp.serializers import CompareSerializer
from myapp.views.common import admin_delete_view, admin_list_view


list_api = admin_list_view(Compare, CompareSerializer)
delete = admin_delete_view(Compare)
