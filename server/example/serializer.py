from rest_framework import serializers

from myapp.models import User, Thing
class UserSerializer(serializers.ModelSerializer):
    create_time =  serializers.DateTimeField(format='%y-%m-%d %H:%M:%S',required=False)

    class Meta:
        model = User
        fields = '__all__'


class ThingSerializer(serializers.ModelSerializer):
    classification_title = serializers.ReadOnlyField(source='classification.title')

    class Meta:
        model = Thing
        fields = '__all__'
