import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "../../../components/Card";
import Button from "../../../components/Button";
import Badge from "../../../components/Badge";
import Input from "../../../components/Input";
import Modal from "../../../components/Modal";
import Alert from "../../../components/Alert";
import { Zap, TrendingUp, DollarSign, CheckCircle } from "lucide-react";

const AdminDashboard = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    discount: 0,
    adminNote: "",
    scheduleDate: "",
  });
  const [message, setMessage] = useState({ type: "", text: "" });

  const fetchCampaigns = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/campaigns");
      setCampaigns(res.data);
      setMessage({ type: "", text: "" });
    } catch (err) {
      setMessage({ type: "error", text: "Failed to fetch campaigns" });
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const openModal = (campaign) => {
    setSelectedCampaign(campaign);
    setFormData({
      discount: 0,
      adminNote: "",
      scheduleDate: "",
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedCampaign(null);
    setFormData({ discount: 0, adminNote: "", scheduleDate: "" });
  };

  const applyDeal = async () => {
    if (!selectedCampaign) return;
    try {
      await axios.post("http://localhost:5000/api/deals/apply", {
        campaignId: selectedCampaign._id,
        advertiser: selectedCampaign.advertiser?._id,
        discount: formData.discount,
        adminNote: formData.adminNote,
      });
      setMessage({ type: "success", text: "Deal applied successfully!" });
      closeModal();
      fetchCampaigns();
    } catch (err) {
      setMessage({ type: "error", text: "Failed to apply deal" });
    }
  };

  const handleApprove = async (id) => {
    try {
      const res = await axios.put(`http://localhost:5000/api/campaigns/${id}/approve`);
      setCampaigns((prev) => prev.map((c) => (c._id === id ? res.data : c)));
      setMessage({ type: "success", text: "Campaign approved!" });
    } catch (err) {
      setMessage({ type: "error", text: "Failed to approve campaign" });
    }
  };

  const handleReject = async (id) => {
    try {
      const res = await axios.put(`http://localhost:5000/api/campaigns/${id}/reject`);
      setCampaigns((prev) => prev.map((c) => (c._id === id ? res.data : c)));
      setMessage({ type: "success", text: "Campaign rejected!" });
    } catch (err) {
      setMessage({ type: "error", text: "Failed to reject campaign" });
    }
  };

  const handleSchedule = async (id) => {
    if (!formData.scheduleDate) {
      setMessage({ type: "warning", text: "Please select a schedule date" });
      return;
    }
    try {
      const formattedDate = formData.scheduleDate.replace("T", " ");
      const res = await axios.put(`http://localhost:5000/api/campaigns/${id}/schedule`, {
        scheduleDate: formattedDate,
      });
      setCampaigns((prev) => prev.map((c) => (c._id === id ? res.data : c)));
      setMessage({ type: "success", text: "Campaign scheduled!" });
      closeModal();
    } catch (err) {
      setMessage({ type: "error", text: "Failed to schedule campaign" });
    }
  };

  const stats = [
    { label: "Total Campaigns", value: campaigns.length, icon: Zap, color: "blue" },
    { label: "Approved", value: campaigns.filter(c => c.status === "approved").length, icon: CheckCircle, color: "green" },
    { label: "Pending", value: campaigns.filter(c => c.status === "pending").length, icon: TrendingUp, color: "yellow" },
    { label: "Rejected", value: campaigns.filter(c => c.status === "rejected").length, icon: DollarSign, color: "red" },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-gray-600">Loading campaigns...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage campaigns, deals, and payments</p>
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
          {stats.map((stat, idx) => (
            <Card key={idx} className="text-center">
              <div className={`bg-${stat.color}-100 text-${stat.color}-600 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            </Card>
          ))}
        </div>

        {/* Campaigns Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {campaigns.map((campaign) => (
            <Card key={campaign._id} shadow>
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{campaign.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{campaign.description}</p>
                </div>
                <Badge variant={campaign.status}>{campaign.status}</Badge>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-gray-200">
                <div>
                  <p className="text-gray-600 text-sm">Budget</p>
                  <p className="text-lg font-semibold text-gray-900">${campaign.budget}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Platform</p>
                  <p className="text-lg font-semibold text-gray-900">{campaign.platform}</p>
                </div>
                {campaign.advertiser && (
                  <div className="col-span-2">
                    <p className="text-gray-600 text-sm">Advertiser</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {campaign.advertiser.name || campaign.advertiser.email}
                    </p>
                  </div>
                )}
              </div>

              {campaign.scheduleDate && (
                <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                  <p className="text-blue-600 text-sm font-semibold">Scheduled</p>
                  <p className="text-gray-900">{new Date(campaign.scheduleDate).toLocaleString()}</p>
                </div>
              )}

              <div className="flex gap-3 flex-wrap">
                <Button
                  variant="success"
                  size="sm"
                  onClick={() => handleApprove(campaign._id)}
                  disabled={campaign.status === "approved"}
                >
                  Approve
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleReject(campaign._id)}
                  disabled={campaign.status === "rejected"}
                >
                  Reject
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => openModal(campaign)}
                >
                  Deal & Schedule
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {campaigns.length === 0 && (
          <Card className="text-center py-12">
            <p className="text-gray-500">No campaigns found</p>
          </Card>
        )}
      </div>

      {/* Modal for Deal & Schedule */}
      <Modal
        isOpen={showModal}
        title={`Manage Deal & Schedule - ${selectedCampaign?.title}`}
        onClose={closeModal}
        size="lg"
        footer={
          <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={closeModal}>Cancel</Button>
            <Button variant="primary" onClick={applyDeal}>Apply Deal</Button>
            <Button variant="warning" onClick={() => handleSchedule(selectedCampaign._id)}>
              Schedule
            </Button>
          </div>
        }
      >
        <div className="space-y-6">
          <Input
            label="Discount (%)"
            type="number"
            value={formData.discount}
            onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
            placeholder="Enter discount percentage"
          />
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Admin Note</label>
            <textarea
              value={formData.adminNote}
              onChange={(e) => setFormData({ ...formData, adminNote: e.target.value })}
              placeholder="Enter admin note"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none"
              rows="4"
            />
          </div>
          <Input
            label="Schedule Date"
            type="datetime-local"
            value={formData.scheduleDate}
            onChange={(e) => setFormData({ ...formData, scheduleDate: e.target.value })}
          />
        </div>
      </Modal>
    </div>
  );
};

export default AdminDashboard;