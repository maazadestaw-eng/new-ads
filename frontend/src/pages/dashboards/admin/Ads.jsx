import React, { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import './adminDashboard.css';

export default function AdsManagement() {
  const [ads, setAds] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [selectedAd, setSelectedAd] = useState(null);

  const fetchAds = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/api/admin/ads');
      setAds(res.data);
      setMessage('');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not load ads.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAds();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const res = await axios.patch(`http://localhost:5000/api/admin/ads/${id}/status`, { status });
      setAds((current) => current.map((ad) => ad._id === id ? res.data : ad));
      setMessage(`Ad ${status}.`);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not update ad.');
    }
  };

  const filteredAds = useMemo(() => (
    ads.filter((ad) =>
      `${ad.title || ''} ${ad.type || ''} ${ad.status || ''} ${ad.campaign?.title || ''}`
        .toLowerCase()
        .includes(search.toLowerCase())
    )
  ), [ads, search]);

  return (
    <section className="page-panel">
      <div className="page-header">
        <div>
          <p className="eyebrow">Admin</p>
          <h1>Ads Management</h1>
        </div>
        <button className="ghost-btn" type="button" onClick={fetchAds}>Refresh</button>
      </div>

      <input
        className="search-input"
        placeholder="Search ads by title, campaign, type, or status"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {message && <p className="status-message">{message}</p>}
      {loading ? <p className="empty-state">Loading ads...</p> : null}

      {!loading && (
        <div className="responsive-table">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Campaign</th>
                <th>Type</th>
                <th>Cost</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAds.map((ad) => (
                <tr key={ad._id}>
                  <td>{ad.title || 'Untitled'}</td>
                  <td>{ad.campaign?.title || 'No campaign'}</td>
                  <td>{ad.type || 'Not set'}</td>
                  <td>{ad.cost || 0} ETB</td>
                  <td><span className={`pill ${String(ad.status || 'pending').toLowerCase()}`}>{ad.status || 'Pending'}</span></td>
                  <td>
                    <div className="table-actions">
                      <button className="ghost-btn" type="button" onClick={() => setSelectedAd(ad)}>View</button>
                      <button className="action-btn" type="button" onClick={() => updateStatus(ad._id, 'Approved')}>Approve</button>
                      <button className="danger-btn" type="button" onClick={() => updateStatus(ad._id, 'Rejected')}>Reject</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredAds.length === 0 && <p className="empty-state">No ads found.</p>}
        </div>
      )}

      {selectedAd && (
        <div className="detail-panel">
          <div className="page-header">
            <h2>{selectedAd.title || 'Ad details'}</h2>
            <button className="ghost-btn" type="button" onClick={() => setSelectedAd(null)}>Close</button>
          </div>
          <p>Campaign: {selectedAd.campaign?.title || 'No campaign'}</p>
          <p>Type: {selectedAd.type || 'Not set'}</p>
          <p>Views: {selectedAd.views || 0}</p>
          <p>Clicks: {selectedAd.clicks || 0}</p>
        </div>
      )}
    </section>
  );
}
