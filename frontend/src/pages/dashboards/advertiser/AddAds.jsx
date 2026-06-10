import React, { useEffect, useState } from "react";
import axios from "axios";

const emptyForm = {
  campaign: "",
  title: "",
  type: "Website",
  cost: "",
};

const AddAds = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const fetchCampaigns = async () => {
    setLoading(true);
    setMessage("");
    try {
      const res = await axios.get("http://localhost:5000/api/campaigns");
      setCampaigns(res.data);
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not load campaigns.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      await axios.post("http://localhost:5000/api/ads", {
        ...formData,
        cost: Number(formData.cost),
      });
      setFormData(emptyForm);
      setMessage("Ad created successfully.");
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not create ad.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="page-panel">
      <div className="page-header">
        <div>
          <p className="eyebrow">Advertiser</p>
          <h1>Add Ads</h1>
        </div>
        <button className="ghost-btn" type="button" onClick={fetchCampaigns}>Refresh</button>
      </div>

      {loading ? (
        <p className="empty-state">Loading campaigns...</p>
      ) : (
        <form className="interactive-form" onSubmit={handleSubmit}>
          <select name="campaign" value={formData.campaign} onChange={handleChange} required>
            <option value="">Select campaign</option>
            {campaigns.map((campaign) => (
              <option key={campaign._id} value={campaign._id}>{campaign.title}</option>
            ))}
          </select>

          <div className="form-grid">
            <input name="title" placeholder="Ad title" value={formData.title} onChange={handleChange} required />
            <select name="type" value={formData.type} onChange={handleChange}>
              <option value="TV">TV</option>
              <option value="Radio">Radio</option>
              <option value="Website">Website</option>
            </select>
            <input type="number" min="0" name="cost" placeholder="Cost" value={formData.cost} onChange={handleChange} required />
          </div>

          {message && <p className="status-message">{message}</p>}

          <button className="action-btn" type="submit" disabled={saving}>
            {saving ? "Creating..." : "Add Ad"}
          </button>
        </form>
      )}
    </section>
  );
};

export default AddAds;
