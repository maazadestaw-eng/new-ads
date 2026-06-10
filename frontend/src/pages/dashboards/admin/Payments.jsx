import React, { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { CSVLink } from 'react-csv';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import Badge from '../../../components/Badge';
import SearchBar from '../../../components/SearchBar';
import DataTable from '../../../components/DataTable';
import Alert from '../../../components/Alert';
import { Download, RotateCw } from 'lucide-react';

export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });

  const fetchPayments = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/api/admin/payments');
      setPayments(res.data);
      setMessage({ type: '', text: '' });
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Could not load payments.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  const markPaid = async (id) => {
    try {
      const res = await axios.patch(`http://localhost:5000/api/admin/payments/${id}/status`, { status: 'paid' });
      setPayments((current) => current.map((payment) => payment._id === id ? res.data : payment));
      setMessage({ type: 'success', text: 'Payment marked as paid.' });
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Could not update payment.' });
    }
  };

  const filteredPayments = useMemo(() => (
    payments.filter((payment) =>
      `${payment.user?.name || ''} ${payment.user?.email || ''} ${payment.ad?.title || ''} ${payment.status || ''}`
        .toLowerCase()
        .includes(search.toLowerCase())
    )
  ), [payments, search]);

  const csvData = filteredPayments.map((payment) => ({
    User: payment.user?.name || payment.user?.email || 'Unknown',
    Ad: payment.ad?.title || 'Unknown',
    Amount: payment.amount || 0,
    Status: payment.status || 'pending',
    Date: new Date(payment.createdAt).toLocaleDateString(),
  }));

  const stats = [
    {
      label: 'Total Payments',
      value: payments.length,
      color: 'blue',
    },
    {
      label: 'Paid',
      value: payments.filter(p => p.status === 'paid').length,
      color: 'green',
    },
    {
      label: 'Pending',
      value: payments.filter(p => p.status === 'pending').length,
      color: 'yellow',
    },
    {
      label: 'Total Amount',
      value: `$${payments.reduce((sum, p) => sum + (p.amount || 0), 0).toFixed(2)}`,
      color: 'purple',
    },
  ];

  const columns = [
    {
      key: 'user',
      label: 'User',
      render: (_, row) => row.user?.name || row.user?.email || 'Unknown',
    },
    {
      key: 'ad',
      label: 'Ad / Campaign',
      render: (_, row) => row.ad?.title || 'Unknown',
    },
    {
      key: 'amount',
      label: 'Amount',
      render: (amount) => `$${amount || 0}`,
    },
    {
      key: 'status',
      label: 'Status',
      render: (status) => (
        <Badge variant={status || 'pending'}>
          {status || 'pending'}
        </Badge>
      ),
    },
    {
      key: '_id',
      label: 'Action',
      render: (_, row) => (
        row.status !== 'paid' ? (
          <Button
            size="sm"
            variant="success"
            onClick={() => markPaid(row._id)}
          >
            Mark Paid
          </Button>
        ) : (
          <Badge variant="paid">Paid</Badge>
        )
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Payments Management</h1>
            <p className="text-gray-600">Track and manage all payment transactions</p>
          </div>
          <div className="flex gap-3">
            <Button
              variant="secondary"
              onClick={fetchPayments}
              className="gap-2"
            >
              <RotateCw className="w-4 h-4" />
              Refresh
            </Button>
            <CSVLink data={csvData} filename="payments.csv">
              <Button variant="primary" className="gap-2">
                <Download className="w-4 h-4" />
                Export CSV
              </Button>
            </CSVLink>
          </div>
        </div>

        {/* Messages */}
        {message.text && (
          <Alert
            type={message.type}
            message={message.text}
            onClose={() => setMessage({ type: '', text: '' })}
            className="mb-6"
          />
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, idx) => (
            <Card key={idx}>
              <p className="text-gray-600 text-sm mb-2">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            </Card>
          ))}
        </div>

        {/* Search */}
        <Card className="mb-8">
          <SearchBar
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by user, ad, or status..."
            className="w-full"
          />
        </Card>

        {/* Table */}
        <Card>
          <DataTable
            columns={columns}
            data={filteredPayments}
            loading={loading}
            emptyMessage="No payments found"
          />
        </Card>
      </div>
    </div>
  );
}
