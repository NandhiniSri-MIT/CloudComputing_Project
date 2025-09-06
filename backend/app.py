from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # allows requests from React

users = {}        # { email: password }
user_carts = {}   # { email: [cartItems] }

@app.route('/signup', methods=['POST'])
def signup():
    data = request.json
    email = data['email']
    password = data['password']
    if email in users:
        return jsonify({'success': False, 'message': 'Email already exists'}), 400
    users[email] = password
    return jsonify({'success': True})

@app.route('/login', methods=['POST'])
def login():
    data = request.json
    email = data['email']
    password = data['password']
    if users.get(email) == password:
        return jsonify({'success': True})
    return jsonify({'success': False, 'message': 'Invalid credentials'}), 401

@app.route('/cart', methods=['POST'])
def update_cart():
    data = request.json
    email = data['email']
    cart = data['cart']
    user_carts[email] = cart
    return jsonify({'success': True})

@app.route('/cart/<email>', methods=['GET'])
def get_cart(email):
    return jsonify(user_carts.get(email, []))

if __name__ == '__main__':
    app.run(debug=True)
