import React from "react";
import ReviewOverview from "../components/ReviewOverview";

function ReviewDashboard() {
  return (
    <div className="container-fluid p-4">
      <h2>Customer Review Analytics</h2>
      <p className="text-muted">Customer Ratings & Feedback Overview</p>

      <h4 className="mt-4">Review Statistics</h4>
      <ReviewOverview />
    </div>
  );
}

export default ReviewDashboard;