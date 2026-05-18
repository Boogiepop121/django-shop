from myapp.models import Answer, Question
from myapp.serializers import AnswerSerializer, QuestionSerializer
from myapp.views.common import admin_create_view, admin_delete_view, admin_list_view, admin_update_view


question_list = admin_list_view(Question, QuestionSerializer)
question_create = admin_create_view(QuestionSerializer)
question_update = admin_update_view(Question, QuestionSerializer)
question_delete = admin_delete_view(Question)
answer_list = admin_list_view(Answer, AnswerSerializer)
answer_create = admin_create_view(AnswerSerializer)
answer_update = admin_update_view(Answer, AnswerSerializer)
answer_delete = admin_delete_view(Answer)
