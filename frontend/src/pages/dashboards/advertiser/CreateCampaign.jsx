import React, { useContext, useState } from "react";
import axios from "axios";
import { AuthContext } from "../../../contexts/AuthContext";

const emptyForm = {
  title: "",
  budget: "",
  startDate: "",
  endDate: "",
};

const CreateCampaign = () => {
  const { user } = useContext(AuthContext);
  const [formData, setFormData] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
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

    setSaving(true);
    try {
      await axios.post("http://localhost:5000/api/campaigns", {
        ...formData,
        budget: Number(formData.budget),
        advertiser: advertiserId,
      });

      setFormData(emptyForm);
      setMessage("Campaign created successfully.");
    } catch (error) {
      setMessage(error.response?.data?.message || "Error creating campaign.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="page-panel">
      <div className="page-header">
        <div>
          <p className="eyebrow">Advertiser</p>
          <h1>Create Campaign</h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="interactive-form">
        <input
          type="text"
          name="title"
          placeholder="Campaign title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          min="1"
          name="budget"
          placeholder="Budget"
          value={formData.budget}
          onChange={handleChange}
          required
        />

        <div className="form-grid">
          <input type="date" name="startDate" value={formData.startDate} onChange={handleChange} />
          <input type="date" name="endDate" value={formData.endDate} onChange={handleChange} />
        </div>

        {message && <p className="status-message">{message}</p>}

        <button className="action-btn" type="submit" disabled={saving}>
          {saving ? "Creating..." : "Create Campaign"}
        </button>
      </form>
    </section>
  );
};

export default CreateCampaign;
