import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";

const Analytics = () => {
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
      setMessage(err.response?.data?.message || "Could not load analytics.");
    } finally {
      setLoading(false);
    }
  };

  const filteredAds = useMemo(() => (
    ads.filter((ad) => `${ad.title} ${ad.type} ${ad.status}`.toLowerCase().includes(search.toLowerCase()))
  ), [ads, search]);

  const totals = filteredAds.reduce((acc, ad) => {
    acc.views += Number(ad.views || 0);
    acc.clicks += Number(ad.clicks || 0);
    acc.cost += Number(ad.cost || 0);
    return acc;
  }, { views: 0, clicks: 0, cost: 0 });

  return (
    <section className="page-panel">
      <div className="page-header">
        <div>
          <p className="eyebrow">Admin</p>
          <h1>Analytics</h1>
        </div>
        <button className="ghost-btn" type="button" onClick={fetchAds}>Refresh</button>
      </div>

      <div className="stats-grid">
        <div className="stat-card"><span>Views</span><strong>{totals.views}</strong></div>
        <div className="stat-card"><span>Clicks</span><strong>{totals.clicks}</strong></div>
        <div className="stat-card"><span>Cost</span><strong>{totals.cost} ETB</strong></div>
      </div>

      <input className="search-input" placeholder="Search analytics" value={search} onChange={(e) => setSearch(e.target.value)} />
      {message && <p className="status-message">{message}</p>}
      {loading ? <p className="empty-state">Loading analytics...</p> : null}

      {!loading && (
        <div className="card-grid">
          {filteredAds.map((ad) => (
            <article key={ad._id} className="data-card">
              <h2>{ad.title || "Untitled ad"}</h2>
              <span className={`pill ${String(ad.status || "pending").toLowerCase()}`}>{ad.status || "Pending"}</span>
              <p>Views: {ad.views || 0}</p>
              <p>Clicks: {ad.clicks || 0}</p>
              <p>Cost: {ad.cost || 0} ETB</p>
            </article>
          ))}
          {filteredAds.length === 0 && <p className="empty-state">No analytics found.</p>}
        </div>
      )}
    </section>
  );
};

export default Analytics;
