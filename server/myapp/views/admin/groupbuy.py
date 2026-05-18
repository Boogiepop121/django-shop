from myapp.models import GroupBuyActivity, GroupBuyMember, GroupBuyTeam
from myapp.serializers import GroupBuyActivitySerializer, GroupBuyMemberSerializer, GroupBuyTeamSerializer
from myapp.views.common import admin_create_view, admin_delete_view, admin_list_view, admin_update_view


list_api = admin_list_view(GroupBuyActivity, GroupBuyActivitySerializer)
create = admin_create_view(GroupBuyActivitySerializer)
update = admin_update_view(GroupBuyActivity, GroupBuyActivitySerializer)
delete = admin_delete_view(GroupBuyActivity)
team_list = admin_list_view(GroupBuyTeam, GroupBuyTeamSerializer)
team_update = admin_update_view(GroupBuyTeam, GroupBuyTeamSerializer)
member_list = admin_list_view(GroupBuyMember, GroupBuyMemberSerializer)
