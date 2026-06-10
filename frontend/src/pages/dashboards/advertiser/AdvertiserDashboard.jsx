import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "../../../components/Card";
import Button from "../../../components/Button";
import Badge from "../../../components/Badge";
import Modal from "../../../components/Modal";
import Alert from "../../../components/Alert";
import Input from "../../../components/Input";
import { Edit, Trash2, Eye } from "lucide-react";

const AdvertiserDashboard = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [editData, setEditData] = useState({});
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      setUser(null);
      setLoading(false);
      return;
    }
    try {
      setUser(JSON.parse(userData));
    } catch (err) {
      localStorage.removeItem("user");
      setUser(null);
      setLoading(false);
    }
  }, []);

  const fetchCampaigns = async (userId) => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/campaigns?advertiser=${userId}`
      );
      setCampaigns(res.data);
      setMessage({ type: "", text: "" });
    } catch (err) {
      setMessage({ type: "error", text: "Failed to fetch campaigns" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?._id) {
      fetchCampaigns(user._id);
    }
  }, [user]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this campaign?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/campaigns/${id}`);
      setCampaigns((prev) => prev.filter((c) => c._id !== id));
      setMessage({ type: "success", text: "Campaign deleted!" });
    } catch (err) {
      setMessage({ type: "error", text: "Failed to delete campaign" });
    }
  };

  const handleEditOpen = (campaign) => {
    setSelectedCampaign(campaign);
    setEditData({
      title: campaign.title,
      budget: campaign.budget,
    });
    setShowModal(true);
  };

  const handleSaveEdit = async () => {
    if (!selectedCampaign) return;
    try {
      const res = await axios.put(
        `http://localhost:5000/api/campaigns/${selectedCampaign._id}`,
        { ...selectedCampaign, ...editData }
      );
      setCampaigns((prev) =>
        prev.map((c) => (c._id === selectedCampaign._id ? res.data : c))
      );
      setMessage({ type: "success", text: "Campaign updated!" });
      setShowModal(false);
    } catch (err) {
      setMessage({ type: "error", text: "Failed to update campaign" });
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="text-center">
          <p className="text-gray-600 mb-4">Please login first to view your campaigns</p>
          <a href="/login" className="text-blue-600 hover:underline">Go to login</a>
        </Card>
      </div>
    );
  }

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
          <h1 className="text-4xl font-bold text-gray-900 mb-2">My Campaigns</h1>
          <p className="text-gray-600">Manage and track your advertising campaigns</p>
          <p className="text-sm text-gray-500 mt-2">Welcome, <span className="font-semibold">{user.name || user.email}</span></p>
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

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <p className="text-gray-600 text-sm mb-2">Total Campaigns</p>
            <p className="text-3xl font-bold text-gray-900">{campaigns.length}</p>
          </Card>
          <Card>
            <p className="text-gray-600 text-sm mb-2">Approved</p>
            <p className="text-3xl font-bold text-green-600">
              {campaigns.filter(c => c.status === "approved").length}
            </p>
          </Card>
          <Card>
            <p className="text-gray-600 text-sm mb-2">Pending Review</p>
            <p className="text-3xl font-bold text-yellow-600">
              {campaigns.filter(c => c.status === "pending").length}
            </p>
          </Card>
        </div>

        {/* Campaigns Grid */}
        {campaigns.length === 0 ? (
          <Card className="text-center py-12">
            <p className="text-gray-500 mb-4">No campaigns yet</p>
            <a href="/advertiser/campaigns/create">
              <Button>Create Your First Campaign</Button>
            </a>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {campaigns.map((campaign) => (
              <Card key={campaign._id} shadow>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {campaign.title}
                    </h3>
                    <p className="text-gray-600 text-sm">{campaign.description}</p>
                  </div>
                  <Badge variant={campaign.status}>{campaign.status}</Badge>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-gray-200">
                  <div>
                    <p className="text-gray-600 text-sm">Budget</p>
                    <p className="text-lg font-semibold text-gray-900">
                      ${campaign.budget}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Platform</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {campaign.platform}
                    </p>
                  </div>
                </div>

                {campaign.scheduleDate && (
                  <div className="mb-6 pb-6 border-b border-gray-200">
                    <p className="text-gray-600 text-sm">Scheduled</p>
                    <p className="text-gray-900">
                      {new Date(campaign.scheduleDate).toLocaleString()}
                    </p>
                  </div>
                )}

                <div className="flex gap-3 flex-wrap">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleEditOpen(campaign)}
                  >
                    <Edit className="w-4 h-4" />
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(campaign._id)}
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </Button>
                  <Button variant="primary" size="sm">
                    <Eye className="w-4 h-4" />
                    View Details
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Edit Modal */}
      <Modal
        isOpen={showModal}
        title={`Edit Campaign - ${selectedCampaign?.title}`}
        onClose={() => setShowModal(false)}
        size="md"
        footer={
          <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSaveEdit}>
              Save Changes
            </Button>
          </div>
        }
      >
        <div className="space-y-6">
          <Input
            label="Campaign Title"
            value={editData.title || ""}
            onChange={(e) => setEditData({ ...editData, title: e.target.value })}
          />
          <Input
            label="Budget"
            type="number"
            value={editData.budget || ""}
            onChange={(e) => setEditData({ ...editData, budget: e.target.value })}
          />
        </div>
      </Modal>
    </div>
  );
};

export default AdvertiserDashboard;