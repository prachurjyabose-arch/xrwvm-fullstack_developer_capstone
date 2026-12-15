import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import "./Dealers.css";
import "../assets/style.css";
import Header from '../Header/Header';

const PostReview = () => {
  const [dealer, setDealer] = useState({});
  const [review, setReview] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [date, setDate] = useState("");
  const [carmodels, setCarmodels] = useState([]);

  let curr_url = window.location.href;
  let root_url = curr_url.substring(0, curr_url.indexOf("postreview"));
  let params = useParams();
  let id = params.id;
  let dealer_url = root_url + `djangoapp/dealer/${id}`;
  let review_url = root_url + `djangoapp/add_review`;
  let carmodels_url = root_url + `djangoapp/get_cars`;

  const postreview = async () => {
    let name = sessionStorage.getItem("firstname") + " " + sessionStorage.getItem("lastname");
    // If the first and second name are stored as null, use the username
    if (name.includes("null")) {
      name = sessionStorage.getItem("username");
    }
    if (!model || review === "" || date === "" || year === "" || model === "") {
      alert("All details are mandatory");
      return;
    }

    let model_split = model.split(" ");
    let make_chosen = model_split[0];
    let model_chosen = model_split[1];

    let jsoninput = JSON.stringify({
      "name": name,
      "dealership": id,
      "review": review,
      "purchase": true,
      "purchase_date": date,
      "car_make": make_chosen,
      "car_model": model_chosen,
      "car_year": year,
    });

    console.log(jsoninput);
    const res = await fetch(review_url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: jsoninput,
    });

    const json = await res.json();
    if (json.status === 200) {
      window.location.href = window.location.origin + "/dealer/" + id;
    }
  };

  const get_dealer = async () => {
    const res = await fetch(dealer_url, {
      method: "GET"
    });
    const retobj = await res.json();

    if (retobj.status === 200) {
      let dealerobjs = Array.from(retobj.dealer);
      if (dealerobjs.length > 0)
        setDealer(dealerobjs[0]);
    }
  };

  const get_cars = async () => {
    const res = await fetch(carmodels_url, {
      method: "GET"
    });
    const retobj = await res.json();

    let carmodelsarr = Array.from(retobj.CarModels);
    setCarmodels(carmodelsarr);
  };

  useEffect(() => {
    get_dealer();
    get_cars();
  }, []);

  return (
    <div style={{ backgroundColor: "#f4f6f9", minHeight: "100vh", paddingBottom: "40px" }}>
      <Header />
      <div
        style={{
          maxWidth: "650px",
          margin: "40px auto",
          backgroundColor: "#ffffff",
          padding: "32px 36px",
          borderRadius: "12px",
          boxShadow: "0 4px 16px rgba(0, 0, 0, 0.08)",
        }}
      >
        <h2 style={{ color: "#1a237e", marginBottom: "6px", fontWeight: "700" }}>
          {dealer.full_name || "Write a Dealership Review"}
        </h2>
        <p style={{ color: "#6c757d", fontSize: "0.95rem", marginBottom: "24px" }}>
          Share your vehicle purchase and dealership experience below.
        </p>

        <div style={{ marginBottom: "20px" }}>
          <label
            htmlFor="review"
            style={{ display: "block", fontWeight: "600", marginBottom: "8px", color: "#333" }}
          >
            Your Review
          </label>
          <textarea
            id="review"
            rows="5"
            placeholder="Write your feedback about customer service, pricing, and vehicle quality..."
            onChange={(e) => setReview(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #ced4da",
              fontSize: "1rem",
              resize: "vertical",
            }}
          />
        </div>

        <div style={{ marginBottom: "18px" }}>
          <label
            htmlFor="purchase-date"
            style={{ display: "block", fontWeight: "600", marginBottom: "6px", color: "#333" }}
          >
            Purchase Date
          </label>
          <input
            id="purchase-date"
            type="date"
            onChange={(e) => setDate(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: "8px",
              border: "1px solid #ced4da",
              fontSize: "1rem",
            }}
          />
        </div>

        <div style={{ marginBottom: "18px" }}>
          <label
            htmlFor="cars"
            style={{ display: "block", fontWeight: "600", marginBottom: "6px", color: "#333" }}
          >
            Car Make & Model
          </label>
          <select
            name="cars"
            id="cars"
            defaultValue=""
            onChange={(e) => setModel(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: "8px",
              border: "1px solid #ced4da",
              fontSize: "1rem",
              backgroundColor: "#fff",
            }}
          >
            <option value="" disabled hidden>
              Choose Car Make and Model
            </option>
            {carmodels.map((carmodel, index) => (
              <option key={index} value={carmodel.CarMake + " " + carmodel.CarModel}>
                {carmodel.CarMake} {carmodel.CarModel}
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: "28px" }}>
          <label
            htmlFor="car-year"
            style={{ display: "block", fontWeight: "600", marginBottom: "6px", color: "#333" }}
          >
            Car Year (2015 – 2023)
          </label>
          <input
            id="car-year"
            type="number"
            placeholder="e.g., 2023"
            onChange={(e) => setYear(e.target.value)}
            max={2023}
            min={2015}
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: "8px",
              border: "1px solid #ced4da",
              fontSize: "1rem",
            }}
          />
        </div>

        <div style={{ display: "flex", gap: "12px" }}>
          <button
            className="postreview"
            onClick={postreview}
            style={{
              flex: 1,
              backgroundColor: "#008080",
              color: "#fff",
              border: "none",
              padding: "12px 20px",
              borderRadius: "8px",
              fontSize: "1rem",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Post Review
          </button>
          <button
            type="button"
            onClick={() => (window.location.href = window.location.origin + "/dealer/" + id)}
            style={{
              backgroundColor: "#e9ecef",
              color: "#333",
              border: "none",
              padding: "12px 20px",
              borderRadius: "8px",
              fontSize: "1rem",
              fontWeight: "500",
              cursor: "pointer",
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostReview;
