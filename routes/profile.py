from flask import Blueprint, request, jsonify, g
from db import users_col, stories_col
from utils.auth import login_required
from bson import ObjectId

profile_bp = Blueprint('profile', __name__)

@profile_bp.route('/', methods=['GET'])
@login_required
def get_profile():
    user = users_col.find_one({'_id': ObjectId(g.user_id)})
    if not user:
        return jsonify({'error': 'User not found.'}), 404
    story_count = stories_col.count_documents({'user_id': g.user_id})
    return jsonify({
        'username': user['username'],
        'status': user.get('status', 'broken'),
        'karma': user.get('karma', 0),
        'story_count': story_count
    }), 200

@profile_bp.route('/status', methods=['PATCH'])
@login_required
def update_status():
    data = request.get_json()
    status = data.get('status')
    if status not in ['broken', 'healing', 'healed', 'still suffering']:
        return jsonify({'error': 'Invalid status.'}), 400
    users_col.update_one({'_id': ObjectId(g.user_id)}, {'$set': {'status': status}})
    return jsonify({'message': 'Status updated.'}), 200
