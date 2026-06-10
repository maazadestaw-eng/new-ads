import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";

const AdminApprove = () => {
  const [ads, setAds] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchAds();
  }, []);

  const fetchAds = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/api/ads");
      setAds(res.data);
      setMessage("");
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not load ads.");
    } finally {
      setLoading(false);
    }
  };

  const approveAd = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/ads/approve/${id}`);
      setAds((current) => current.map((ad) => ad._id === id ? { ...ad, status: "Approved" } : ad));
      setMessage("Ad approved.");
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not approve ad.");
    }
  };

  const pendingAds = useMemo(() => (
    ads.filter((ad) =>
      `${ad.title} ${ad.type} ${ad.campaign?.title || ""} ${ad.status}`
        .toLowerCase()
        .includes(search.toLowerCase())
    )
  ), [ads, search]);

  return (
    <section className="page-panel">
      <div className="page-header">
        <div>
          <p className="eyebrow">Admin</p>
          <h1>Ad Approvals</h1>
        </div>
        <button className="ghost-btn" type="button" onClick={fetchAds}>Refresh</button>
      </div>

      <input
        className="search-input"
        placeholder="Search ads by title, type, campaign, or status"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {message && <p className="status-message">{message}</p>}
      {loading ? <p className="empty-state">Loading ads...</p> : null}

      {!loading && (
        <div className="card-grid">
          {pendingAds.map((ad) => (
            <article key={ad._id} className="data-card">
              <div>
                <h2>{ad.title || "Untitled ad"}</h2>
                <p>Campaign: {ad.campaign?.title || "No campaign"}</p>
                <p>Type: {ad.type || "Not set"}</p>
                <span className={`pill ${String(ad.status || "pending").toLowerCase()}`}>{ad.status || "Pending"}</span>
              </div>
              {String(ad.status).toLowerCase() === "pending" && (
                <button className="action-btn" type="button" onClick={() => approveAd(ad._id)}>Approve Ad</button>
              )}
            </article>
          ))}
          {pendingAds.length === 0 && <p className="empty-state">No ads found.</p>}
        </div>
      )}
    </section>
  );
};

export default AdminApprove;
