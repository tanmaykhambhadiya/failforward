from flask import Blueprint, request, jsonify
from db import users_col
from utils.username import generate_username
from utils.auth import generate_token
from models.user import UserRegisterModel, UserLoginModel
import bcrypt
from bson import ObjectId

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    try:
        user = UserRegisterModel(**data)
    except Exception as e:
        return jsonify({'error': str(e)}), 400
    if users_col.find_one({'email': user.email}):
        return jsonify({'error': 'Email already registered.'}), 409
    hashed = bcrypt.hashpw(user.password.encode(), bcrypt.gensalt())
    username = generate_username(user.name, user.gender, user.age)
    user_doc = {
        'name': user.name,
        'email': user.email,
        'password': hashed,
        'gender': user.gender,
        'age': user.age,
        'username': username,
        'status': 'broken',
        'karma': 0,
        'story_count': 0
    }
    users_col.insert_one(user_doc)
    return jsonify({'message': 'Registration successful!', 'username': username}), 201

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    try:
        user = UserLoginModel(**data)
    except Exception as e:
        return jsonify({'error': str(e)}), 400
    db_user = users_col.find_one({'email': user.email})
    if not db_user or not bcrypt.checkpw(user.password.encode(), db_user['password']):
        return jsonify({'error': 'Invalid credentials.'}), 401
    token = generate_token(db_user['_id'])
    return jsonify({'token': token}), 200
