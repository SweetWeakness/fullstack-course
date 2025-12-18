from django.contrib.auth.models import User
from rest_framework import serializers
from .models import Post, Comment


class UserPublicSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username"]


class RegisterSerializer(serializers.Serializer):
    username = serializers.CharField(min_length=3, max_length=150)
    password = serializers.CharField(min_length=6, write_only=True)

    def validate_username(self, value: str):
        if User.objects.filter(username=value).exists():
            raise serializers.ValidationError("Username already exists")
        return value

    def create(self, validated_data):
        return User.objects.create_user(
            username=validated_data["username"],
            password=validated_data["password"],
        )


class CommentSerializer(serializers.ModelSerializer):
    author = UserPublicSerializer(read_only=True)

    class Meta:
        model = Comment
        fields = ["id", "post", "text", "author", "created_at"]
        read_only_fields = ["id", "author", "created_at"]

    def create(self, validated_data):
        request = self.context["request"]
        return Comment.objects.create(author=request.user, **validated_data)


class PostSerializer(serializers.ModelSerializer):
    author = UserPublicSerializer(read_only=True)
    comments_count = serializers.IntegerField(read_only=True)

    class Meta:
        model = Post
        fields = ["id", "title", "body", "author", "comments_count", "created_at", "updated_at"]
        read_only_fields = ["id", "author", "comments_count", "created_at", "updated_at"]

    def create(self, validated_data):
        request = self.context["request"]
        return Post.objects.create(author=request.user, **validated_data)
