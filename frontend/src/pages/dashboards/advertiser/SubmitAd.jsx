import React, { useContext, useState } from "react";
import axios from "axios";
import { AuthContext } from "../../../contexts/AuthContext";

const emptyForm = {
  title: "",
  description: "",
  adContent: "",
  platform: "Website",
  budget: "",
  startDate: "",
  endDate: "",
  paymentMethod: "Bank",
};

const SubmitAd = () => {
  const { user } = useContext(AuthContext);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const storedUser = JSON.parse(localStorage.getItem("user") || "null");
    const advertiserId = user?._id || user?.id || storedUser?._id || storedUser?.id;

    if (!advertiserId) {
      setMessage("Please login first.");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/campaigns", {
        ...form,
        budget: Number(form.budget),
        advertiser: advertiserId,
      });

      setForm(emptyForm);
      setMessage(`Submitted successfully. Total cost: ${res.data.totalCost || 0} ETB`);
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not submit the ad.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-panel">
      <div className="page-header">
        <div>
          <p className="eyebrow">Advertiser</p>
          <h1>Submit Ad</h1>
        </div>
      </div>

      <form className="interactive-form" onSubmit={handleSubmit}>
        <input name="title" placeholder="Ad title" value={form.title} onChange={handleChange} required />
        <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} />
        <textarea name="adContent" placeholder="Ad content" value={form.adContent} onChange={handleChange} />

        <div className="form-grid">
          <select name="platform" value={form.platform} onChange={handleChange}>
            <option value="TV">TV</option>
            <option value="Radio">Radio</option>
            <option value="Website">Website</option>
          </select>
          <input name="budget" type="number" min="1" placeholder="Budget" value={form.budget} onChange={handleChange} required />
          <input name="startDate" type="date" value={form.startDate} onChange={handleChange} />
          <input name="endDate" type="date" value={form.endDate} onChange={handleChange} />
          <select name="paymentMethod" value={form.paymentMethod} onChange={handleChange}>
            <option value="Bank">Bank Transfer</option>
            <option value="Cash">Cash Payment</option>
          </select>
        </div>

        {message && <p className="status-message">{message}</p>}

        <button className="action-btn" type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit Ad"}
        </button>
      </form>
    </section>
  );
};

export default SubmitAd;
