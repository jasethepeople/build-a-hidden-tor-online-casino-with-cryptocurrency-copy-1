import os
import sys
# DON'T CHANGE THIS !!!
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from flask import Flask, send_from_directory
from flask_cors import CORS
from src.models.user import db
from src.routes.user import user_bp
from src.routes.casino import casino_bp
from src.routes.crypto_payments import crypto_bp

# Configure static folder to point to the built frontend
frontend_dist_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), '..', 'casino-frontend', 'dist')
frontend_dist_path = os.path.abspath(frontend_dist_path)

app = Flask(__name__, static_folder=frontend_dist_path)
app.config['SECRET_KEY'] = 'crypto_casino_secret_key_2024_tor_hidden_service'

# Enable CORS for all routes
CORS(app, supports_credentials=True, origins=['*'])

# Register API blueprints
app.register_blueprint(user_bp, url_prefix='/api')
app.register_blueprint(casino_bp, url_prefix='/api/casino')
app.register_blueprint(crypto_bp, url_prefix='/api/crypto')

# Database configuration
app.config['SQLALCHEMY_DATABASE_URI'] = f"sqlite:///{os.path.join(os.path.dirname(__file__), 'database', 'app.db')}"
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db.init_app(app)

# Initialize database
with app.app_context():
    db.create_all()

# Serve static files and handle SPA routing
@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    """Serve the React app and handle client-side routing"""
    static_folder_path = app.static_folder
    
    if static_folder_path is None:
        return "Static folder not configured", 404

    # If it's an API route, let Flask handle it normally
    if path.startswith('api/'):
        return "API endpoint not found", 404
    
    # Check if the requested file exists
    if path != "" and os.path.exists(os.path.join(static_folder_path, path)):
        return send_from_directory(static_folder_path, path)
    else:
        # For all other routes, serve index.html (SPA routing)
        index_path = os.path.join(static_folder_path, 'index.html')
        if os.path.exists(index_path):
            return send_from_directory(static_folder_path, 'index.html')
        else:
            return f"Frontend build not found at {static_folder_path}. Please run 'npm run build' in the frontend directory.", 404

# Health check endpoint
@app.route('/health')
def health_check():
    return {'status': 'healthy', 'service': 'crypto-casino'}, 200

# Production configuration
if __name__ == '__main__':
    # Check if frontend build exists
    if not os.path.exists(frontend_dist_path):
        print(f"Warning: Frontend build not found at {frontend_dist_path}")
        print("Please run 'npm run build' in the casino-frontend directory")
    
    # Run in production mode
    app.run(host='0.0.0.0', port=5000, debug=False, threaded=True)

