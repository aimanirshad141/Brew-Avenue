from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
import sqlite3
import json
import uuid

app = Flask(__name__)
CORS(app)

DATABASE = 'brew_avenue.db'


# ---------------- DATABASE ----------------

def get_db_connection():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn


def create_table():
    conn = get_db_connection()

    conn.execute("""
        CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            order_number TEXT UNIQUE,
            items TEXT,
            total REAL,
            status TEXT DEFAULT 'Pending'
        )
    """)

    conn.execute("""
        CREATE TABLE IF NOT EXISTS bookings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            booking_id TEXT UNIQUE,
            name TEXT,
            phone TEXT,
            date TEXT,
            time TEXT,
            guests INTEGER,
            seating TEXT,
            status TEXT DEFAULT 'Pending'
        )
    """)

    conn.commit()
    conn.close()


create_table()


# ---------------- HOME ----------------

@app.route('/')
def home():
    return jsonify({
        "message": "Welcome to Brew Avenue ☕",
        "status": "Backend is running"
    })


@app.route('/admin')
def admin():
    return send_from_directory(app.root_path, 'admin.html')


# ---------------- ORDERS ----------------

@app.route('/order', methods=['POST'])
def place_order():
    data = request.get_json(silent=True)

    if not data:
        return jsonify({"error": "Invalid order data"}), 400

    try:
        order_number = data.get('orderNumber') or (
            "BA-" + uuid.uuid4().hex[:8].upper()
        )

        items = data.get('items', [])
        total = data.get('total', 0)

        if not items:
            return jsonify({"error": "Order items are required"}), 400

        conn = get_db_connection()

        conn.execute("""
            INSERT INTO orders (order_number, items, total, status)
            VALUES (?, ?, ?, ?)
        """, (
            order_number,
            json.dumps(items),
            total,
            'Pending'
        ))

        conn.commit()
        conn.close()

        return jsonify({
            "message": "Order saved successfully!",
            "orderNumber": order_number,
            "status": "Pending"
        }), 201

    except sqlite3.IntegrityError:
        return jsonify({"error": "Order number already exists"}), 409

    except Exception as error:
        return jsonify({"error": str(error)}), 500


@app.route('/orders', methods=['GET'])
def get_orders():
    conn = get_db_connection()

    rows = conn.execute(
        'SELECT * FROM orders ORDER BY id DESC'
    ).fetchall()

    conn.close()

    saved_orders = []

    for row in rows:
        saved_orders.append({
            "id": row["id"],
            "orderNumber": row["order_number"],
            "items": json.loads(row["items"]),
            "total": row["total"],
            "status": row["status"]
        })

    return jsonify(saved_orders)


@app.route('/update_status/<int:order_id>', methods=['POST'])
def update_status(order_id):
    data = request.get_json(silent=True) or {}
    status = data.get('status')

    if status not in ['Pending', 'Preparing', 'Completed']:
        return jsonify({"error": "Invalid order status"}), 400

    conn = get_db_connection()

    result = conn.execute(
        'UPDATE orders SET status = ? WHERE id = ?',
        (status, order_id)
    )

    conn.commit()
    conn.close()

    if result.rowcount == 0:
        return jsonify({"error": "Order not found"}), 404

    return jsonify({
        "message": "Order status updated successfully!",
        "status": status
    })


@app.route('/track/<order_number>', methods=['GET'])
def track_order(order_number):
    conn = get_db_connection()

    order = conn.execute(
        'SELECT * FROM orders WHERE order_number = ?',
        (order_number,)
    ).fetchone()

    conn.close()

    if order is None:
        return jsonify({"message": "Order not found"}), 404

    return jsonify({
        "orderNumber": order["order_number"],
        "items": json.loads(order["items"]),
        "total": order["total"],
        "status": order["status"]
    })


# ---------------- BOOKINGS ----------------

@app.route('/booking', methods=['POST'])
def book_seating():
    data = request.get_json(silent=True)

    if not data:
        return jsonify({"error": "Invalid booking data"}), 400

    try:
        name = data.get('name')
        phone = data.get('phone')
        date = data.get('date')
        time = data.get('time')
        guests = data.get('guests')
        seating = data.get('seating')

        if not all([name, phone, date, time, guests, seating]):
            return jsonify({
                "error": "Please fill in all booking details"
            }), 400

        booking_id = "BA-" + uuid.uuid4().hex[:8].upper()

        conn = get_db_connection()

        conn.execute("""
            INSERT INTO bookings
            (booking_id, name, phone, date, time, guests, seating, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            booking_id,
            name,
            phone,
            date,
            time,
            guests,
            seating,
            'Pending'
        ))

        conn.commit()
        conn.close()

        return jsonify({
            "message": "Booking saved successfully!",
            "bookingId": booking_id,
            "status": "Pending"
        }), 201

    except Exception as error:
        return jsonify({"error": str(error)}), 500


@app.route('/bookings', methods=['GET'])
def get_bookings():
    conn = get_db_connection()

    rows = conn.execute(
        'SELECT * FROM bookings ORDER BY id DESC'
    ).fetchall()

    conn.close()

    saved_bookings = []

    for row in rows:
        saved_bookings.append({
            "id": row["id"],
            "bookingId": row["booking_id"],
            "name": row["name"],
            "phone": row["phone"],
            "date": row["date"],
            "time": row["time"],
            "guests": row["guests"],
            "seating": row["seating"],
            "status": row["status"]
        })

    return jsonify(saved_bookings)


@app.route('/update_booking_status/<int:booking_id>', methods=['POST'])
def update_booking_status(booking_id):
    data = request.get_json(silent=True) or {}
    status = data.get('status')

    if status not in ['Pending', 'Confirmed', 'Cancelled']:
        return jsonify({"error": "Invalid booking status"}), 400

    conn = get_db_connection()

    result = conn.execute(
        'UPDATE bookings SET status = ? WHERE id = ?',
        (status, booking_id)
    )

    conn.commit()
    conn.close()

    if result.rowcount == 0:
        return jsonify({"error": "Booking not found"}), 404

    return jsonify({
        "message": "Booking status updated successfully!",
        "status": status
    })

# ---------------- NEWSLETTER SUBSCRIBE ----------------

@app.route('/subscribe', methods=['POST'])
def subscribe():
    data = request.get_json(silent=True) or {}
    email = data.get('email', '').strip().lower()

    if not email or '@' not in email:
        return jsonify({"error": "Please enter a valid email address"}), 400

    conn = get_db_connection()

    try:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS subscribers (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                email TEXT UNIQUE,
                date_subscribed TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        """)

        conn.execute(
            "INSERT INTO subscribers (email) VALUES (?)",
            (email,)
        )

        conn.commit()

        return jsonify({
            "message": "Thank you for subscribing! ☕",
            "email": email
        }), 201

    except sqlite3.IntegrityError:
        return jsonify({
            "message": "You are already subscribed!"
        }), 409

    finally:
        conn.close()
        # --------- SUBSCRIBERS ADMIN ---------

@app.route('/api/subscribers', methods=['GET'])
def get_subscribers():
    conn = get_db_connection()

    try:
        rows = conn.execute(
            "SELECT * FROM subscribers ORDER BY id DESC"
        ).fetchall()

        subscribers = [dict(row) for row in rows]

        return jsonify(subscribers)

    finally:
        conn.close()
        # ---------------- CONTACT MESSAGES ----------------

def create_contact_table():
    conn = get_db_connection()
    try:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS contact_messages (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                subject TEXT,
                message TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        """)
        conn.commit()
    finally:
        conn.close()


@app.route('/api/contact', methods=['POST'])
def add_contact_message():
    data = request.get_json() or {}

    name = data.get('name', '').strip()
    email = data.get('email', '').strip()
    subject = data.get('subject', '').strip()
    message = data.get('message', '').strip()

    if not name or not email or not message:
        return jsonify({"error": "Please fill all required fields"}), 400

    create_contact_table()
    conn = get_db_connection()

    try:
        conn.execute(
            "INSERT INTO contact_messages (name, email, subject, message) VALUES (?, ?, ?, ?)",
            (name, email, subject, message)
        )
        conn.commit()
        return jsonify({"success": True, "message": "Message sent successfully!"})
    finally:
        conn.close()


@app.route('/api/contacts', methods=['GET'])
def get_contact_messages():
    create_contact_table()
    conn = get_db_connection()

    try:
        rows = conn.execute(
            "SELECT * FROM contact_messages ORDER BY id DESC"
        ).fetchall()
        return jsonify([dict(row) for row in rows])
    finally:
        conn.close()

# ---------------- END CONTACT MESSAGES ----------------
# ---------------- HEALTH CHECK ----------------

@app.route('/health', methods=['GET'])
def health():
    return jsonify({
        "status": "success",
        "message": "Brew Avenue backend is working perfectly ☕"
    })


# ---------------- RUN SERVER ----------------

if __name__ == '__main__':

    app.run(debug=True)