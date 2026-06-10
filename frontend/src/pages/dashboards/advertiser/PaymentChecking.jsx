import React, { useContext, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { AuthContext } from "../../../contexts/AuthContext";
import Card from "../../../components/Card";
import SearchBar from "../../../components/SearchBar";
import DataTable from "../../../components/DataTable";
import Badge from "../../../components/Badge";
import Button from "../../../components/Button";
import Alert from "../../../components/Alert";
import { RotateCw, DollarSign } from "lucide-react";

export default function PaymentChecking() {
  const { user } = useContext(AuthContext);
  const [campaigns, setCampaigns] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    if (!user?._id) {
      setMessage({ type: "warning", text: "Please login first." });
      setLoading(false);
      return;
    }
    fetchCampaigns();
  }, [user]);

  const fetchCampaigns = async () => {
    if (!user?._id) return;
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/campaigns?advertiser=${user._id}`);
      setCampaigns(res.data);
      setMessage({ type: "", text: "" });
    } catch (err) {
      setMessage({ type: "error", text: err.response?.data?.message || "Could not load payment status." });
    } finally {
      setLoading(false);
    }
  };

  const filtered = useMemo(
    () =>
      campaigns.filter((campaign) =>
        `${campaign.title} ${campaign.paymentMethod || ""} ${campaign.paymentStatus || ""}`
          .toLowerCase()
          .includes(search.toLowerCase())
      ),
    [campaigns, search]
  );

  const stats = [
    {
      label: "Total Campaigns",
      value: campaigns.length,
      icon: "📊",
    },
    {
      label: "Paid",
      value: campaigns.filter(c => c.paymentStatus === "paid").length,
      icon: "✅",
    },
    {
      label: "Pending",
      value: campaigns.filter(c => c.paymentStatus === "pending").length,
      icon: "⏳",
    },
    {
      label: "Total Cost",
      value: `$${campaigns.reduce((sum, c) => sum + (c.totalCost || 0), 0).toFixed(2)}`,
      icon: "💰",
    },
  ];

  const columns = [
    {
      key: "title",
      label: "Campaign",
      render: (title) => <span className="font-semibold">{title}</span>,
    },
    {
      key: "paymentMethod",
      label: "Payment Method",
      render: (method) => (
        <Badge variant="primary" size="sm">
          {method || "Not selected"}
        </Badge>
      ),
    },
    {
      key: "paymentStatus",
      label: "Status",
      render: (status) => (
        <Badge variant={status || "pending"} size="sm">
          {status || "pending"}
        </Badge>
      ),
    },
    {
      key: "totalCost",
      label: "Total Cost",
      render: (cost) => `$${cost || 0}`,
    },
  ];

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="text-center">
          <p className="text-gray-600 mb-4">Please login to view payments</p>
          <a href="/login">
            <Button>Go to Login</Button>
          </a>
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
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Payment Status</h1>
            <p className="text-gray-600">Track payments for all your campaigns</p>
          </div>
          <Button
            variant="secondary"
            onClick={fetchCampaigns}
            className="gap-2"
          >
            <RotateCw className="w-4 h-4" />
            Refresh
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

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, idx) => (
            <Card key={idx}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm mb-2">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <span className="text-4xl opacity-20">{stat.icon}</span>
              </div>
            </Card>
          ))}
        </div>

        {/* Search */}
        <Card className="mb-8">
          <SearchBar
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by campaign, method, or status..."
            className="w-full"
          />
        </Card>

        {/* Table */}
        <Card>
          <DataTable
            columns={columns}
            data={filtered}
            loading={loading}
            emptyMessage="No campaigns found"
          />
        </Card>
      </div>
    </div>
  );
}
