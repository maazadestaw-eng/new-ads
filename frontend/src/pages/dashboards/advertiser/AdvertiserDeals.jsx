import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../../../contexts/AuthContext";
import Card from "../../../components/Card";
import Badge from "../../../components/Badge";
import Alert from "../../../components/Alert";
import { TrendingDown, Gift } from "lucide-react";

const AdvertiserDeals = () => {
  const { user } = useContext(AuthContext);
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    if (!user?._id) {
      setLoading(false);
      return;
    }

    const fetchDeals = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/deals/advertiser/${user._id}`
        );
        setDeals(res.data);
        setMessage({ type: "", text: "" });
      } catch (err) {
        setMessage({ type: "error", text: "Failed to load deals" });
      } finally {
        setLoading(false);
      }
    };

    fetchDeals();
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="text-center">
          <p className="text-gray-600">Please login to view deals</p>
        </Card>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-gray-600">Loading deals...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Available Deals</h1>
          <p className="text-gray-600">Special discounts and promotions for your campaigns</p>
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
        {deals.length === 0 ? (
          <Card className="text-center py-12">
            <Gift className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 mb-4">No deals available yet</p>
            <p className="text-gray-400 text-sm">Check back soon for special offers!</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {deals.map((deal) => (
              <Card key={deal._id} shadow>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {deal.campaign?.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {deal.campaign?.description}
                    </p>
                  </div>
                  <Badge variant={deal.status || "pending"}>
                    {deal.status || "pending"}
                  </Badge>
                </div>

                {/* Discount Highlight */}
                <div className="mb-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-green-600">
                      {deal.discount}%
                    </span>
                    <span className="text-gray-600">Discount</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    Applied to your campaign budget
                  </p>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-gray-200">
                  <div>
                    <p className="text-gray-600 text-sm">Campaign Budget</p>
                    <p className="text-lg font-semibold text-gray-900">
                      ${deal.campaign?.budget}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Platform</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {deal.campaign?.platform}
                    </p>
                  </div>
                </div>

                {/* Admin Note */}
                {deal.adminNote && (
                  <div className="mb-6 pb-6 border-b border-gray-200">
                    <p className="text-gray-600 text-sm font-semibold mb-2">Admin Note</p>
                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <p className="text-gray-700 text-sm">{deal.adminNote}</p>
                    </div>
                  </div>
                )}

                {/* Status Info */}
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <TrendingDown className="w-4 h-4 text-green-600" />
                  <span>
                    Save up to ${Math.floor((deal.campaign?.budget * deal.discount) / 100)}!
                  </span>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdvertiserDeals;