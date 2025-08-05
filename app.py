from flask import Flask, render_template, request, redirect, url_for
import mysql.connector
from bcrypt import hashpw, gensalt, checkpw

app = Flask(__name__)

# MySQL Database Configuration
db_config = {
    'host': 'localhost',
    'user': 'root',  # Default MySQL user in XAMPP
    'password': '',  # Default is no password
    'database': 'endtoend'
}

@app.route('/')
def home():
    return render_template('register.html')

@app.route('/register', methods=['POST'])
def register():
    first_name = request.form['first_name']
    last_name = request.form['last_name']
    email = request.form['email']
    mobile_number = request.form['mobile_number']
    password = request.form['password']

    # Hash the password for security
    hashed_password = hashpw(password.encode('utf-8'), gensalt())

    try:
        conn = mysql.connector.connect(**db_config)
        cursor = conn.cursor()
        query = """
            INSERT INTO users (first_name, last_name, email, mobile_number, password)
            VALUES (%s, %s, %s, %s, %s)
        """
        cursor.execute(query, (first_name, last_name, email, mobile_number, hashed_password))
        conn.commit()
        cursor.close()
        conn.close()
        return "Registration successful! You can now log in."
    except mysql.connector.Error as err:
        return f"Error: {err}"

@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        email = request.form['email']
        password = request.form['password']

        try:
            conn = mysql.connector.connect(**db_config)
            cursor = conn.cursor(dictionary=True)
            query = "SELECT * FROM users WHERE email = %s"
            cursor.execute(query, (email,))
            user = cursor.fetchone()
            cursor.close()
            conn.close()

            # Check if user exists and verify the password
            if user and checkpw(password.encode('utf-8'), user['password'].encode('utf-8')):
                return f"Welcome, {user['first_name']} {user['last_name']}!"
            else:
                return "Invalid email or password. Please try again."
        except mysql.connector.Error as err:
            return f"Error: {err}"

    return render_template('index.html')

if __name__ == "__main__":
    app.run(debug=True)
