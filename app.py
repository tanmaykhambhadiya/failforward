import os
from flask import Flask, session
from flask_cors import CORS
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
# Configure CORS to allow requests from frontend
CORS(app, resources={
    r"/api/*": {
        "origins": ["http://localhost:8080"],
        "methods": ["GET", "POST", "PUT", "PATCH", "DELETE"],
        "allow_headers": ["Content-Type"],
        "supports_credentials": True
    }
})
app.config['SECRET_KEY'] = 'your-secret-key-here'  # For session management

# Register blueprints/routes
from routes.auth import auth_bp
from routes.profile import profile_bp
from routes.stories import stories_bp
from routes.mental import mental_bp

app.register_blueprint(auth_bp, url_prefix='/api')
app.register_blueprint(profile_bp, url_prefix='/api/profile')
app.register_blueprint(stories_bp, url_prefix='/api/stories')
app.register_blueprint(mental_bp, url_prefix='/api/mental')

if __name__ == '__main__':
    app.run(debug=True)
