import React, { useEffect, useState, useContext, useMemo } from "react";
import axios from "axios";
import { AuthContext } from "../../../contexts/AuthContext";
import { Link } from "react-router-dom";
import Card from "../../../components/Card";
import Button from "../../../components/Button";
import Badge from "../../../components/Badge";
import Modal from "../../../components/Modal";
import DataTable from "../../../components/DataTable";
import SearchBar from "../../../components/SearchBar";
import Alert from "../../../components/Alert";
import Stat from "../../../components/Stat";
import { Edit, Trash2, Eye, Bell, RotateCw, Plus } from "lucide-react";

const Adverthome = () => {
  const { user } = useContext(AuthContext);

  const [ads, setAds] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all"); // all, approved, pending, paid
  const [loading, setLoading] = useState(true);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedAd, setSelectedAd] = useState(null);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [stats, setStats] = useState({
    total: 0,
    approved: 0,
    pending: 0,
    revenue: 0,
  });

  useEffect(() => {
    if (!user?._id) {
      setLoading(false);
      return;
    }
    fetchAds(user._id);
  }, [user]);

  const fetchAds = async (id) => {
    setLoading(true);
    try {
      const res = await axios.get(
        `http://localhost:5000/api/campaigns?advertiser=${id}`
      );
      setAds(res.data);

      const total = res.data.length;
      const approved = res.data.filter((a) => a.status === "approved").length;
      const pending = res.data.filter((a) => a.status === "pending").length;
      const revenue = res.data
        .filter((a) => a.paymentStatus === "paid")
        .reduce((sum, a) => sum + (a.totalCost || 0), 0);

      setStats({ total, approved, pending, revenue });
      setMessage({ type: "", text: "" });
    } catch (err) {
      setMessage({ type: "error", text: "Failed to load campaigns" });
    } finally {
      setLoading(false);
    }
  };

  const filteredAds = useMemo(() => {
    let result = ads;

    // Filter by status/payment
    if (filter === "approved") {
      result = result.filter((a) => a.status === "approved");
    } else if (filter === "pending") {
      result = result.filter((a) => a.status === "pending");
    } else if (filter === "paid") {
      result = result.filter((a) => a.paymentStatus === "paid");
    }

    // Search
    result = result.filter((a) =>
      `${a.title} ${a.platform} ${a.status}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );

    return result;
  }, [ads, search, filter]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this campaign?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/campaigns/${id}`);
      setAds((prev) => prev.filter((a) => a._id !== id));
      setMessage({ type: "success", text: "Campaign deleted!" });
    } catch (err) {
      setMessage({ type: "error", text: "Failed to delete campaign" });
    }
  };

  const openDetail = (ad) => {
    setSelectedAd(ad);
    setShowDetailModal(true);
  };

  const columns = [
    {
      key: "title",
      label: "Campaign Title",
      render: (_, row) => (
        <button
          onClick={() => openDetail(row)}
          className="text-blue-600 hover:underline font-semibold"
        >
          {row.title}
        </button>
      ),
    },
    {
      key: "platform",
      label: "Platform",
      render: (platform) => <Badge variant="primary">{platform}</Badge>,
    },
    {
      key: "budget",
      label: "Budget",
      render: (budget) => `$${budget}`,
    },
    {
      key: "status",
      label: "Status",
      render: (status) => <Badge variant={status || "pending"}>{status}</Badge>,
    },
    {
      key: "paymentStatus",
      label: "Payment",
      render: (status) => (
        <Badge variant={status === "paid" ? "paid" : "pending"}>
          {status === "paid" ? "💳 Paid" : "💰 Pending"}
        </Badge>
      ),
    },
    {
      key: "_id",
      label: "Actions",
      render: (_, row) => (
        <div className="flex gap-2">
          <Button size="sm" variant="secondary" onClick={() => openDetail(row)}>
            <Eye className="w-4 h-4" />
          </Button>
          <Button
            size="sm"
            variant="danger"
            onClick={() => handleDelete(row._id)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      ),
    },
  ];

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="text-center">
          <p className="text-gray-600">Loading user...</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Advertiser Home
            </h1>
            <p className="text-gray-600">Welcome back, {user.name || user.email}!</p>
          </div>
          <Link to="/advertiser/campaigns/create">
            <Button variant="primary" size="lg" className="gap-2">
              <Plus className="w-5 h-5" />
              New Campaign
            </Button>
          </Link>
        </div>

        {/* Messages */}
        {message.text && (
          <Alert
            type={message.type}
            message={message.text}
            onClose={() => setMessage({ type: "", text: "" })}
            className="mb-6"
          />
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <p className="text-gray-600 text-sm mb-2">Total Campaigns</p>
            <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
          </Card>
          <Card>
            <p className="text-gray-600 text-sm mb-2">Approved</p>
            <p className="text-3xl font-bold text-green-600">{stats.approved}</p>
          </Card>
          <Card>
            <p className="text-gray-600 text-sm mb-2">Pending Review</p>
            <p className="text-3xl font-bold text-yellow-600">{stats.pending}</p>
          </Card>
          <Card>
            <p className="text-gray-600 text-sm mb-2">Revenue</p>
            <p className="text-3xl font-bold text-blue-600">${stats.revenue}</p>
          </Card>
        </div>

        {/* Recent Notifications */}
        {ads.length > 0 && (
          <Card className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Bell className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg font-bold text-gray-900">Recent Updates</h2>
            </div>
            <div className="space-y-3">
              {ads.slice(0, 3).map((ad) => (
                <div
                  key={ad._id}
                  className="flex items-start justify-between p-3 bg-blue-50 rounded-lg border border-blue-200"
                >
                  <div>
                    <p className="font-semibold text-gray-900">{ad.title}</p>
                    <p className="text-sm text-gray-600">
                      Status: <span className="font-semibold">{ad.status}</span> •
                      Payment:{" "}
                      <span className="font-semibold">{ad.paymentStatus}</span>
                    </p>
                  </div>
                  <Badge variant={ad.status}>{ad.status}</Badge>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Search & Filter */}
        <Card className="mb-8">
          <div className="flex gap-4 flex-wrap items-center">
            <SearchBar
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search campaigns..."
              className="flex-1 min-w-[250px]"
            />
            <div className="flex gap-2">
              <Button
                variant={filter === "all" ? "primary" : "secondary"}
                size="sm"
                onClick={() => setFilter("all")}
              >
                All
              </Button>
              <Button
                variant={filter === "approved" ? "primary" : "secondary"}
                size="sm"
                onClick={() => setFilter("approved")}
              >
                Approved
              </Button>
              <Button
                variant={filter === "pending" ? "primary" : "secondary"}
                size="sm"
                onClick={() => setFilter("pending")}
              >
                Pending
              </Button>
              <Button
                variant={filter === "paid" ? "primary" : "secondary"}
                size="sm"
                onClick={() => setFilter("paid")}
              >
                Paid
              </Button>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => fetchAds(user._id)}
              className="gap-2"
            >
              <RotateCw className="w-4 h-4" />
              Refresh
            </Button>
          </div>
        </Card>

        {/* Campaigns Table */}
        <Card>
          <DataTable
            columns={columns}
            data={filteredAds}
            loading={loading}
            emptyMessage="No campaigns found"
          />
        </Card>
      </div>

      {/* Detail Modal */}
      <Modal
        isOpen={showDetailModal}
        title={`Campaign Details - ${selectedAd?.title}`}
        onClose={() => setShowDetailModal(false)}
        size="lg"
        footer={
          <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={() => setShowDetailModal(false)}>
              Close
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                handleDelete(selectedAd._id);
                setShowDetailModal(false);
              }}
            >
              Delete Campaign
            </Button>
          </div>
        }
      >
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-gray-600 text-sm mb-1">Title</p>
              <p className="font-semibold text-gray-900">{selectedAd?.title}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm mb-1">Status</p>
              <Badge variant={selectedAd?.status}>{selectedAd?.status}</Badge>
            </div>
            <div>
              <p className="text-gray-600 text-sm mb-1">Platform</p>
              <p className="font-semibold text-gray-900">{selectedAd?.platform}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm mb-1">Budget</p>
              <p className="font-semibold text-gray-900">${selectedAd?.budget}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm mb-1">Payment Status</p>
              <Badge
                variant={
                  selectedAd?.paymentStatus === "paid" ? "paid" : "pending"
                }
              >
                {selectedAd?.paymentStatus}
              </Badge>
            </div>
            <div>
              <p className="text-gray-600 text-sm mb-1">Payment Method</p>
              <p className="font-semibold text-gray-900">
                {selectedAd?.paymentMethod || "Not set"}
              </p>
            </div>
          </div>

          <div>
            <p className="text-gray-600 text-sm mb-2">Description</p>
            <p className="text-gray-900 bg-gray-50 p-3 rounded-lg">
              {selectedAd?.description || "No description"}
            </p>
          </div>

          {selectedAd?.scheduleDate && (
            <div>
              <p className="text-gray-600 text-sm mb-2">Scheduled Date</p>
              <p className="font-semibold text-gray-900">
                {new Date(selectedAd.scheduleDate).toLocaleString()}
              </p>
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
};

export default Adverthome;