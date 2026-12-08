
import React, { useState } from "react";

function MLDashboard() {
  const [estimatedDays, setEstimatedDays] = useState("");
  const [deliveryResult, setDeliveryResult] = useState(null);
  const [lateResult, setLateResult] = useState(null);

  const [customerOrders, setCustomerOrders] = useState("");
  const [totalSpent, setTotalSpent] = useState("");
  const [avgSpent, setAvgSpent] = useState("");
  const [segmentResult, setSegmentResult] = useState(null);

  const [error, setError] = useState("");

  const predictDelivery = async () => {
    try {
      setError("");
      setDeliveryResult(null);

      if (!estimatedDays || Number(estimatedDays) <= 0) {
        setError("Enter valid estimated delivery days");
        return;
      }

      const response = await fetch(
       `${import.meta.env.VITE_API_URL}/api/ml/delivery-time`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            estimated_delivery_days: Number(estimatedDays)
          })
        }
      );

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Prediction failed");

      setDeliveryResult(data);
    } catch (err) {
      setError(err.message);
    }
  };

  const predictLateDelivery = async () => {
    try {
      setError("");
      setLateResult(null);

      if (!estimatedDays || Number(estimatedDays) <= 0) {
        setError("Enter valid estimated delivery days");
        return;
      }

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/ml/late-delivery`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            estimated_delivery_days: Number(estimatedDays)
          })
        }
      );

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Prediction failed");

      setLateResult(data);
    } catch (err) {
      setError(err.message);
    }
  };

  const predictCustomerSegment = async () => {
    try {
      setError("");
      setSegmentResult(null);

      if (
        customerOrders === "" ||
        totalSpent === "" ||
        avgSpent === "" ||
        Number(customerOrders) < 0 ||
        Number(totalSpent) < 0 ||
        Number(avgSpent) < 0
      ) {
        setError("Enter valid customer details");
        return;
      }

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/ml/customer-segment`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            total_orders: Number(customerOrders),
            total_spent: Number(totalSpent),
            avg_spent: Number(avgSpent)
          })
        }
      );

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Prediction failed");

      setSegmentResult(data);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container-fluid p-4">
      <h2 className="fw-bold">Machine Learning Predictions</h2>
      <p className="text-muted">
        AI-powered delivery predictions and customer segmentation
      </p>

      {error && (
        <div className="alert alert-danger">{error}</div>
      )}

      {/* DELIVERY TIME PREDICTION */}
      <div className="card shadow-sm p-4 mt-4">
        <h5>1. Delivery Time Prediction</h5>

        <label className="form-label mt-3">
          Estimated Delivery Days
        </label>

        <input
          type="number"
          min="1"
          className="form-control"
          value={estimatedDays}
          onChange={(e) => setEstimatedDays(e.target.value)}
          placeholder="Enter estimated delivery days"
        />

        <button
          className="btn btn-primary mt-3"
          onClick={predictDelivery}
        >
          Predict Delivery Time
        </button>

        {deliveryResult && (
          <div className="alert alert-info mt-3">
            <h6>Prediction Result</h6>
            Estimated Days: {deliveryResult.estimated_delivery_days}
            <br />
            Predicted Actual Days:{" "}
            {deliveryResult.predicted_actual_delivery_days}
          </div>
        )}
      </div>

      {/* LATE DELIVERY PREDICTION */}
      <div className="card shadow-sm p-4 mt-4">
        <h5>2. Late Delivery Prediction</h5>

        <p className="text-muted">
          Uses estimated delivery days to predict delivery status.
        </p>

        <button
          className="btn btn-success"
          onClick={predictLateDelivery}
        >
          Predict Late Delivery
        </button>

        {lateResult && (
          <div className="alert alert-warning mt-3">
            <h6>Prediction Result</h6>
            Status: {lateResult.prediction}
          </div>
        )}
      </div>

      {/* CUSTOMER SEGMENTATION */}
      <div className="card shadow-sm p-4 mt-4">
        <h5>3. Customer Segmentation</h5>

        <label className="form-label mt-3">
          Total Orders
        </label>

        <input
          type="number"
          min="0"
          className="form-control"
          value={customerOrders}
          onChange={(e) => setCustomerOrders(e.target.value)}
          placeholder="Enter total orders"
        />

        <label className="form-label mt-3">
          Total Spent
        </label>

        <input
          type="number"
          min="0"
          className="form-control"
          value={totalSpent}
          onChange={(e) => setTotalSpent(e.target.value)}
          placeholder="Enter total amount spent"
        />

        <label className="form-label mt-3">
          Average Spent
        </label>

        <input
          type="number"
          min="0"
          className="form-control"
          value={avgSpent}
          onChange={(e) => setAvgSpent(e.target.value)}
          placeholder="Enter average spending"
        />

        <button
          className="btn btn-dark mt-3"
          onClick={predictCustomerSegment}
        >
          Predict Customer Segment
        </button>

        {segmentResult && (
          <div className="alert alert-success mt-3">
            <h6>Customer Segment Result</h6>
            Segment: {segmentResult.customer_segment}
          </div>
        )}
      </div>
    </div>
  );
}

export default MLDashboard;
