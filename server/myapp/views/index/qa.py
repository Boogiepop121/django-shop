from myapp.models import Answer, Question
from myapp.serializers import AnswerSerializer, QuestionSerializer
from myapp.views.common import index_create_view, index_delete_view, index_list_view


question_list = index_list_view(Question, QuestionSerializer, user_filter=True, thing_filter=True)
question_create = index_create_view(QuestionSerializer)
question_delete = index_delete_view(Question)
answer_list = index_list_view(Answer, AnswerSerializer)
answer_create = index_create_view(AnswerSerializer)
answer_delete = index_delete_view(Answer)
