from myapp.models import Permission, Role, RolePermission, UserRole
from myapp.serializers import PermissionSerializer, RolePermissionSerializer, RoleSerializer, UserRoleSerializer
from myapp.views.common import admin_create_view, admin_delete_view, admin_list_view, admin_update_view


role_list = admin_list_view(Role, RoleSerializer)
role_create = admin_create_view(RoleSerializer)
role_update = admin_update_view(Role, RoleSerializer)
role_delete = admin_delete_view(Role)
permission_list = admin_list_view(Permission, PermissionSerializer)
permission_create = admin_create_view(PermissionSerializer)
permission_update = admin_update_view(Permission, PermissionSerializer)
permission_delete = admin_delete_view(Permission)
user_role_list = admin_list_view(UserRole, UserRoleSerializer)
user_role_create = admin_create_view(UserRoleSerializer)
user_role_delete = admin_delete_view(UserRole)
role_permission_list = admin_list_view(RolePermission, RolePermissionSerializer)
role_permission_create = admin_create_view(RolePermissionSerializer)
role_permission_delete = admin_delete_view(RolePermission)
