import React, { useState, useEffect } from "react";
import axios from "axios";
import Card from "../../../components/Card";
import Button from "../../../components/Button";
import Badge from "../../../components/Badge";
import Input from "../../../components/Input";
import Modal from "../../../components/Modal";
import Alert from "../../../components/Alert";
import { Plus, Edit2, Trash2 } from "lucide-react";

const AdminDeals = () => {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingDeal, setEditingDeal] = useState(null);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [formData, setFormData] = useState({
    title: "",
    discount: "",
    startDate: "",
    endDate: "",
    channels: [],
    sendSms: false,
    autoApply: false,
  });

  const fetchDeals = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/deals");
      setDeals(res.data);
    } catch (err) {
      setMessage({ type: "error", text: "Failed to load deals" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDeals();
  }, []);

  const openModal = (deal = null) => {
    if (deal) {
      setEditingDeal(deal);
      setFormData({
        title: deal.title || "",
        discount: deal.discount || "",
        startDate: deal.startDate || "",
        endDate: deal.endDate || "",
        channels: deal.channels || [],
        sendSms: deal.sendSms || false,
        autoApply: deal.autoApply || false,
      });
    } else {
      setEditingDeal(null);
      setFormData({
        title: "",
        discount: "",
        startDate: "",
        endDate: "",
        channels: [],
        sendSms: false,
        autoApply: false,
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingDeal(null);
  };

  const handleChannelChange = (channel) => {
    setFormData((prev) => ({
      ...prev,
      channels: prev.channels.includes(channel)
        ? prev.channels.filter((c) => c !== channel)
        : [...prev.channels, channel],
    }));
  };

  const saveDeal = async () => {
    try {
      if (editingDeal) {
        await axios.put(`http://localhost:5000/api/deals/${editingDeal._id}`, formData);
        setMessage({ type: "success", text: "Deal updated successfully!" });
      } else {
        await axios.post("http://localhost:5000/api/deals", formData);
        setMessage({ type: "success", text: "Deal created successfully!" });
      }
      closeModal();
      fetchDeals();
    } catch (err) {
      setMessage({ type: "error", text: "Failed to save deal" });
    }
  };

  const deleteDeal = async (id) => {
    if (!window.confirm("Delete this deal?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/deals/${id}`);
      setMessage({ type: "success", text: "Deal deleted!" });
      fetchDeals();
    } catch (err) {
      setMessage({ type: "error", text: "Failed to delete deal" });
    }
  };

  const endDeal = async (id) => {
    try {
      await axios.patch(`http://localhost:5000/api/deals/${id}/end`);
      setMessage({ type: "success", text: "Deal ended!" });
      fetchDeals();
    } catch (err) {
      setMessage({ type: "error", text: "Failed to end deal" });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="inline-block w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Deals Management</h1>
            <p className="text-gray-600">Configure promotions and special discounts</p>
          </div>
          <Button variant="primary" size="lg" onClick={() => openModal()}>
            <Plus className="w-5 h-5" />
            New Deal
          </Button>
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

        {/* Deals Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {deals.length === 0 ? (
            <Card className="lg:col-span-2 text-center py-12">
              <p className="text-gray-500 mb-4">No deals found</p>
              <Button onClick={() => openModal()}>Create First Deal</Button>
            </Card>
          ) : (
            deals.map((deal) => (
              <Card key={deal._id} shadow>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{deal.title}</h3>
                  </div>
                  <Badge variant="pending">{deal.status || "active"}</Badge>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-gray-200">
                  <div>
                    <p className="text-gray-600 text-sm">Discount</p>
                    <p className="text-2xl font-bold text-green-600">{deal.discount}%</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Period</p>
                    <p className="text-sm text-gray-900">
                      {deal.startDate && deal.endDate
                        ? `${new Date(deal.startDate).toLocaleDateString()} - ${new Date(deal.endDate).toLocaleDateString()}`
                        : "Not set"}
                    </p>
                  </div>
                </div>

                {deal.channels && deal.channels.length > 0 && (
                  <div className="mb-6 pb-6 border-b border-gray-200">
                    <p className="text-gray-600 text-sm mb-2">Channels</p>
                    <div className="flex gap-2 flex-wrap">
                      {deal.channels.map((ch) => (
                        <Badge key={ch} variant="primary" size="sm">
                          {ch}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {(deal.sendSms || deal.autoApply) && (
                  <div className="mb-6 pb-6 border-b border-gray-200 space-y-2">
                    {deal.sendSms && (
                      <p className="text-sm text-gray-700 flex items-center gap-2">
                        <span className="w-2 h-2 bg-blue-600 rounded-full" />
                        SMS notifications enabled
                      </p>
                    )}
                    {deal.autoApply && (
                      <p className="text-sm text-gray-700 flex items-center gap-2">
                        <span className="w-2 h-2 bg-blue-600 rounded-full" />
                        Auto-apply to new ads
                      </p>
                    )}
                  </div>
                )}

                <div className="flex gap-3">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => openModal(deal)}
                  >
                    <Edit2 className="w-4 h-4" />
                    Edit
                  </Button>
                  <Button variant="warning" size="sm" onClick={() => endDeal(deal._id)}>
                    End Now
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => deleteDeal(deal._id)}
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </Button>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>

      {/* Modal */}
      <Modal
        isOpen={showModal}
        title={editingDeal ? "Edit Deal" : "Create New Deal"}
        onClose={closeModal}
        size="lg"
        footer={
          <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={closeModal}>Cancel</Button>
            <Button variant="primary" onClick={saveDeal}>Save Deal</Button>
          </div>
        }
      >
        <div className="space-y-6">
          <Input
            label="Deal Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="e.g., Holiday 10% OFF"
            required
          />

          <Input
            label="Discount (%)"
            type="number"
            value={formData.discount}
            onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
            required
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Start Date"
              type="date"
              value={formData.startDate}
              onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
            />
            <Input
              label="End Date"
              type="date"
              value={formData.endDate}
              onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Channels</label>
            <div className="space-y-2">
              {["TV", "Radio", "Online"].map((channel) => (
                <label key={channel} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.channels.includes(channel)}
                    onChange={() => handleChannelChange(channel)}
                    className="w-4 h-4 rounded border-gray-300"
                  />
                  <span className="text-gray-700">{channel}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-3 bg-blue-50 p-4 rounded-lg">
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={formData.sendSms}
                onChange={(e) => setFormData({ ...formData, sendSms: e.target.checked })}
                className="w-4 h-4 rounded border-gray-300 mt-1"
              />
              <div>
                <p className="font-semibold text-gray-800">Send SMS to companies</p>
                <p className="text-sm text-gray-600">Broadcasting to active partners</p>
              </div>
            </label>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={formData.autoApply}
                onChange={(e) => setFormData({ ...formData, autoApply: e.target.checked })}
                className="w-4 h-4 rounded border-gray-300 mt-1"
              />
              <div>
                <p className="font-semibold text-gray-800">Auto-apply to new ads</p>
                <p className="text-sm text-gray-600">Within the defined date range</p>
              </div>
            </label>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AdminDeals;