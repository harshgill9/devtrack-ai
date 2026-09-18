from rest_framework import serializers


class JobMatchSerializer(serializers.Serializer):
    resume_id = serializers.IntegerField()
    job_id = serializers.IntegerField(required=False)
    job_description = serializers.CharField(required=False, allow_blank=True)