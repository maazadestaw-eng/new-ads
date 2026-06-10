import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import './adminDashboard.css';
import { FaUsers, FaAd, FaDollarSign, FaCheck, FaClock } from 'react-icons/fa';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Link } from "react-router-dom";

export default function AdminHome() {
  const [adminData, setAdminData] = useState(null);
  const [campaigns, setCampaigns] = useState([]);
  const navigate = useNavigate();

  // Fetch dashboard stats
  useEffect(() => {
    axios.get("http://localhost:5000/api/admin/dashboard")
      .then((response) => setAdminData(response.data))
      .catch((error) => console.error("Error fetching admin data:", error));
  }, []);

  // Fetch campaigns
  useEffect(() => {
    axios.get("http://localhost:5000/api/campaigns")
      .then(res => setCampaigns(res.data))
      .catch(err => console.error(err));
  }, []);

  // Approve campaign
  const approve = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/campaigns/${id}/approve`);
      setCampaigns(prev => prev.map(c => c._id === id ? { ...c, status: 'approved' } : c));
    } catch (err) {
      console.error(err);
    }
  };

  // Reject campaign
  const reject = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/campaigns/${id}/reject`);
      setCampaigns(prev => prev.map(c => c._id === id ? { ...c, status: 'rejected' } : c));
    } catch (err) {
      console.error(err);
    }
  };
  const Navbar = () => (
  <nav style={{
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 0%',
    backgroundColor: 'transparent',
    color: 'white',
    position: 'sticky',
    top: 0,
    zIndex: 100
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#fff', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
        <div style={{ width: '26px', height: '26px', backgroundColor: '#e3292e', borderRadius: '4px', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#fff', fontSize: '10px', fontWeight: 'bold', fontFamily: 'sans-serif' }}>
          አሚኮ
        </div>
      </div>
      <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#e3292e' }}>AMECO digital ads system</span>
    </div>

    <div style={{ display: 'flex', alignItems: 'center', gap: '30px', fontSize: '0.9rem' }}>
 <Link
          to="/"
          className="py-1 px-3 text-lg text-white hover:text-sky-300 rounded-2xl hover:bg-slate-700 transition duration-300"
        >
          Home
        </Link>
         <Link
                  to="/about"
                  className="py-1 px-3 text-lg text-white hover:text-sky-300 rounded-2xl hover:bg-slate-700 transition duration-300"
                >
                  About Us
                </Link>
        <Link
                  to="/contactus"
                  className="py-1 px-3 text-lg text-white hover:text-sky-300 rounded-2xl hover:bg-slate-700 transition duration-300"
                >
                  Contact
                </Link>
      <Link to="/login"  className="logout-btn" style={{ color: 'blue', textDecoration: 'none', marginLeft: '10px', fontWeight: 'bold' }}>Logout</Link>
      
    </div>
  </nav>
);

  // Line chart (Monthly Revenue)
  const lineChartData = [
    { name: 'Jan', Revenue: adminData?.totalRevenue / 12 || 0 },
    { name: 'Feb', Revenue: adminData?.totalRevenue / 12 || 0 },
    { name: 'Mar', Revenue: adminData?.totalRevenue / 12 || 0 },
    { name: 'Apr', Revenue: adminData?.totalRevenue / 12 || 0 },
    { name: 'May', Revenue: adminData?.totalRevenue / 12 || 0 },
    { name: 'Jun', Revenue: adminData?.totalRevenue / 12 || 0 },
  ];

  // Pie chart (Pending vs Approved Ads)
  const pieChartData = [
    { name: 'Pending', value: adminData?.totalPendingAds || 0 },
    { name: 'Approved', value: adminData?.totalApprovedAds || 0 }
  ];

  return (
    <div className='admin-body'>
      <h2>Admin Dashboard</h2>
    <Navbar />
      <button onClick={() => navigate('/advertiser/advertHome')}>
        Go to advertiser home
      </button>

      <p>Welcome to the admin dashboard. Use the sidebar to navigate.</p>

      {/* Cards */}
      <div className='dashboard-grid'>
        <div className='card'>
          <FaUsers size={30} color="#4e73df" />
          <h3>Total Users</h3>
          <p>{adminData?.totalUsers || 0}</p>
        </div>

        <div className='card'>
          <FaAd size={30} color="#1cc88a" />
          <h3>Total Ads</h3>
          <p>{adminData?.totalAds || 0}</p>
        </div>

        <div className='card'>
          <FaCheck size={30} color="#36b9cc" />
          <h3>Approved Ads</h3>
          <p>{adminData?.totalApprovedAds || 0}</p>
        </div>

        <div className='card'>
          <FaClock size={30} color="#f6c23e" />
          <h3>Scheduled Ads</h3>
          <p>{adminData?.totalScheduledAds || 0}</p>
        </div>

        <div className='card'>
          <FaDollarSign size={30} color="#e74a3b" />
          <h3>Total Revenue</h3>
          <p>${adminData?.totalRevenue || 0}</p>
        </div>
      </div>

      {/* Campaign Table */}
      <table className="campaign-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Budget</th>
            <th>Status</th>
            <th>Advertiser</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {campaigns.map((c) => (
            <tr key={c._id}>
              <td>{c.title}</td>
              <td>${c.budget}</td>
              <td>{c.status}</td>
              <td>{c.advertiser?.name}</td>
              <td>
                {c.status === 'pending' && (
                  <>
                    <button onClick={() => approve(c._id)}>Approve</button>
                    <button onClick={() => reject(c._id)}>Reject</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Line Chart */}
      <div className='chart-container'>
        <h3>Monthly Revenue</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={lineChartData} margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
            <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="Revenue" stroke="#4e73df" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart */}
      <div className='chart-container'>
        <h3>Pending vs Approved Ads</h3>
        <PieChart width={300} height={300}>
          <Pie data={pieChartData} dataKey="value" outerRadius={100} label>
            <Cell fill="#f6c23e" />
            <Cell fill="#1cc88a" />
          </Pie>
          <Tooltip />
        </PieChart>
      </div>

      {/* Images */}
      <div className='dashboard-images'>
        <img src="/images/ad-banner1.jpg" alt="Ad Banner" />
        <img src="/images/ad-banner2.jpg" alt="Ad Banner" />
      </div>
    </div>
  );
}