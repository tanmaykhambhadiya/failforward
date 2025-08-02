from flask import Blueprint, request, jsonify, g
from db import stories_col, comments_col, users_col
from utils.auth import login_required
from models.story import StoryModel
from bson import ObjectId
from datetime import datetime

stories_bp = Blueprint('stories', __name__)

@stories_bp.route('/', methods=['POST'])
@login_required
def post_story():
    data = request.get_json()
    try:
        story = StoryModel(**data)
    except Exception as e:
        return jsonify({'error': str(e)}), 400
    user = users_col.find_one({'_id': ObjectId(g.user_id)})
    doc = {
        'title': story.title,
        'content': story.content,
        'category': story.category,
        'username': user['username'],
        'user_id': g.user_id,
        'timestamp': datetime.utcnow(),
        'karma_count': 0,
        'comment_count': 0
    }
    stories_col.insert_one(doc)
    users_col.update_one({'_id': ObjectId(g.user_id)}, {'$inc': {'story_count': 1}})
    return jsonify({'message': 'Story posted!'}), 201

@stories_bp.route('/', methods=['GET'])
def get_stories():
    stories = list(stories_col.find().sort('timestamp', -1))
    for s in stories:
        s['_id'] = str(s['_id'])
    return jsonify({'stories': stories}), 200

@stories_bp.route('/<id>', methods=['GET'])
def get_story(id):
    story = stories_col.find_one({'_id': ObjectId(id)})
    if not story:
        return jsonify({'error': 'Story not found.'}), 404
    story['_id'] = str(story['_id'])
    comments = list(comments_col.find({'story_id': id}))
    for c in comments:
        c['_id'] = str(c['_id'])
    story['comments'] = comments
    return jsonify(story), 200

@stories_bp.route('/<id>/comment', methods=['POST'])
@login_required
def post_comment(id):
    data = request.get_json()
    comment_text = data.get('comment_text')
    if not comment_text:
        return jsonify({'error': 'Comment required.'}), 400
    user = users_col.find_one({'_id': ObjectId(g.user_id)})
    comment = {
        'story_id': id,
        'comment_text': comment_text,
        'comment_owner': user['username'],
        'owner_id': g.user_id,
        'upvotes': 0,
        'upvoted_by': [],
        'timestamp': datetime.utcnow()
    }
    comments_col.insert_one(comment)
    stories_col.update_one({'_id': ObjectId(id)}, {'$inc': {'comment_count': 1}})
    return jsonify({'message': 'Comment added!'}), 201

@stories_bp.route('/comments/<comment_id>/upvote', methods=['POST'])
@login_required
def upvote_comment(comment_id):
    comment = comments_col.find_one({'_id': ObjectId(comment_id)})
    if not comment:
        return jsonify({'error': 'Comment not found.'}), 404
    if g.user_id in comment.get('upvoted_by', []):
        return jsonify({'error': 'Already upvoted.'}), 400
    comments_col.update_one({'_id': ObjectId(comment_id)}, {'$inc': {'upvotes': 1}, '$push': {'upvoted_by': g.user_id}})
    users_col.update_one({'username': comment['comment_owner']}, {'$inc': {'karma': 1}})
    return jsonify({'message': 'Upvoted!'}), 200
