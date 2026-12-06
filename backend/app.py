
from flask import Flask, jsonify, request
from flask_cors import CORS
from db import get_db_connection

import joblib
import os
import pandas as pd

app = Flask(__name__)
CORS(app)

# ==============================
# LOAD MACHINE LEARNING MODELS
# ==============================

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

delivery_model = joblib.load(
    os.path.join(BASE_DIR, "delivery_time_model.pkl")
)

late_model = joblib.load(
    os.path.join(BASE_DIR, "late_delivery_model.pkl")
)

customer_model = joblib.load(
    os.path.join(BASE_DIR, "customer_segmentation_model.pkl")
)

customer_scaler = joblib.load(
    os.path.join(BASE_DIR, "customer_scaler.pkl")
)


# ==============================
# HOME
# ==============================

@app.route("/")
def home():
    return "E-Commerce Analytics API is Running!"


# ==============================
# HEALTH CHECK
# ==============================

@app.route("/api/health")
def health():
    return jsonify({
        "message": "API is healthy",
        "status": "success"
    })


# ==============================
# SALES
# ==============================

@app.route("/api/sales")
def sales():
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT SUM(price), COUNT(DISTINCT order_id)
        FROM order_items
    """)

    result = cursor.fetchone()
    cursor.close()
    conn.close()

    return jsonify({
        "total_revenue": float(result[0] or 0),
        "total_orders": int(result[1] or 0)
    })


# ==============================
# ORDERS
# ==============================

@app.route("/api/orders")
def orders():
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT order_status, COUNT(*)
        FROM orders
        GROUP BY order_status
    """)

    results = cursor.fetchall()
    cursor.close()
    conn.close()

    return jsonify({
        "order_summary": {
            status: count for status, count in results
        }
    })


# ==============================
# CUSTOMERS
# ==============================

@app.route("/api/customers")
def customers():
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT
            COUNT(DISTINCT customer_unique_id),
            COUNT(DISTINCT customer_city),
            COUNT(DISTINCT customer_state)
        FROM customers
    """)

    result = cursor.fetchone()
    cursor.close()
    conn.close()

    return jsonify({
        "total_customers": int(result[0] or 0),
        "total_cities": int(result[1] or 0),
        "total_states": int(result[2] or 0)
    })


# ==============================
# PAYMENTS
# ==============================

@app.route("/api/payments")
def payments():
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT payment_type, SUM(payment_value)
        FROM payments
        GROUP BY payment_type
    """)

    results = cursor.fetchall()
    cursor.close()
    conn.close()

    return jsonify({
        "payment_summary": {
            payment_type: round(float(total or 0), 2)
            for payment_type, total in results
        }
    })


# ==============================
# PAYMENT COUNT
# ==============================

@app.route("/api/payment-count")
def payment_count():
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT payment_type, COUNT(*)
        FROM payments
        GROUP BY payment_type
    """)

    results = cursor.fetchall()
    cursor.close()
    conn.close()

    return jsonify({
        "payment_count": {
            payment_type: count
            for payment_type, count in results
        }
    })


# ==============================
# PRODUCTS
# ==============================

@app.route("/api/products")
def products():
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT
            COUNT(DISTINCT product_id),
            COUNT(DISTINCT product_category_name)
        FROM products
    """)

    result = cursor.fetchone()
    cursor.close()
    conn.close()

    return jsonify({
        "total_products": int(result[0] or 0),
        "total_categories": int(result[1] or 0)
    })


# ==============================
# REVIEWS
# ==============================

@app.route("/api/reviews")
def reviews():
    return jsonify({
        "total_reviews": 99224,
        "average_review_score": 4.09,
        "five_star_reviews": 57328,
        "one_star_reviews": 11424
    })


# ==============================
# DELIVERY
# ==============================

@app.route("/api/delivery")
def delivery():
    return jsonify({
        "average_delivery_days": 12.09,
        "late_orders": 7307,
        "late_rate": 7.57
    })


# ==============================
# ML: DELIVERY TIME PREDICTION
# ==============================

@app.route("/api/ml/delivery-time", methods=["POST"])
def predict_delivery_time():
    try:
        data = request.get_json()

        estimated_days = float(data["estimated_delivery_days"])

        input_data = pd.DataFrame({
            "estimated_delivery_days": [estimated_days]
        })

        prediction = delivery_model.predict(input_data)

        return jsonify({
            "estimated_delivery_days": estimated_days,
            "predicted_actual_delivery_days": round(
                float(prediction[0]), 2
            )
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 400


# ==============================
# ML: LATE DELIVERY PREDICTION
# ==============================

@app.route("/api/ml/late-delivery", methods=["POST"])
def predict_late_delivery():
    try:
        data = request.get_json()

        estimated_days = float(data["estimated_delivery_days"])

        input_data = pd.DataFrame({
            "estimated_delivery_days": [estimated_days]
        })

        prediction = late_model.predict(input_data)

        return jsonify({
            "estimated_delivery_days": estimated_days,
            "late_delivery_prediction": int(prediction[0]),
            "prediction": (
                "Late" if prediction[0] == 1 else "On Time"
            )
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 400


# ==============================
# ML: CUSTOMER SEGMENTATION
# ==============================

@app.route("/api/ml/customer-segment", methods=["POST"])
def predict_customer_segment():
    try:
        data = request.get_json()

        input_data = pd.DataFrame({
            "total_orders": [float(data["total_orders"])],
            "total_spent": [float(data["total_spent"])],
            "avg_spent": [float(data["avg_spent"])]
        })

        scaled_data = customer_scaler.transform(input_data)

        prediction = customer_model.predict(scaled_data)

        return jsonify({
            "customer_segment": int(prediction[0])
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 400


# ==============================
# RUN SERVER
# ==============================

if __name__ == "__main__":
    app.run(debug=True)
