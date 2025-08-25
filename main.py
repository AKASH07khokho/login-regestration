from flask import Flask, request, jsonify
import re

app = Flask(__name__)

# In-memory "database" for demonstration purposes
users_db = []

# Helper function to validate email format
def is_valid_email(email):
    pattern = r'^[\w\.-]+@[\w\.-]+\.\w+$'
    return re.match(pattern, email) is not None

@app.route('/register', methods=['POST'])
def register():
    data = request.json

    # Extract fields
    name = data.get('name')
    email = data.get('email')
    password = data.get('password')

    # Basic validation
    if not name or not email or not password:
        return jsonify({"error": "All fields are required"}), 400

    if not is_valid_email(email):
        return jsonify({"error": "Invalid email format"}), 400

    # Check for existing user
    if any(user['email'] == email for user in users_db):
        return jsonify({"error": "Email already registered"}), 400

    # "Save" user (in-memory)
    user = {
        "name": name,
        "email": email,
        "password": password  # NOTE: In production, never store plain passwords!
    }
    users_db.append(user)

    return jsonify({"message": "User registered successfully"}), 201

if __name__ == '__main__':
    app.run(debug=True)

