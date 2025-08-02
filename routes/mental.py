from flask import Blueprint, request, jsonify, g
from db import checkins_col
from utils.auth import login_required
from datetime import datetime

mental_bp = Blueprint('mental', __name__)

@mental_bp.route('/checkin', methods=['POST'])
@login_required
def checkin():
    data = request.get_json()
    mood = data.get('mood')
    note = data.get('note', '')
    if mood not in ['happy', 'sad', 'anxious', 'okay']:
        return jsonify({'error': 'Invalid mood.'}), 400
    checkin_doc = {
        'user_id': g.user_id,
        'mood': mood,
        'note': note,
        'timestamp': datetime.utcnow()
    }
    checkins_col.insert_one(checkin_doc)
    return jsonify({'message': 'Check-in saved.'}), 201

@mental_bp.route('/journal', methods=['GET'])
@login_required
def journal():
    checkins = list(checkins_col.find({'user_id': g.user_id}).sort('timestamp', -1))
    for c in checkins:
        c['_id'] = str(c['_id'])
    return jsonify({'journal': checkins}), 200
