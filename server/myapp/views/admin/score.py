from myapp.models import ScoreExchange, ScoreLog, ScoreProduct
from myapp.serializers import ScoreExchangeSerializer, ScoreLogSerializer, ScoreProductSerializer
from myapp.views.common import admin_create_view, admin_delete_view, admin_list_view, admin_update_view


product_list = admin_list_view(ScoreProduct, ScoreProductSerializer)
product_create = admin_create_view(ScoreProductSerializer)
product_update = admin_update_view(ScoreProduct, ScoreProductSerializer)
product_delete = admin_delete_view(ScoreProduct)
log_list = admin_list_view(ScoreLog, ScoreLogSerializer)
exchange_list = admin_list_view(ScoreExchange, ScoreExchangeSerializer)
exchange_update = admin_update_view(ScoreExchange, ScoreExchangeSerializer)
