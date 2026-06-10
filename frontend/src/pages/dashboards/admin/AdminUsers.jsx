import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/api/admin/users");
      setUsers(res.data);
      setMessage("");
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not load users.");
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = useMemo(() => (
    users.filter((user) => {
      const matchesSearch = `${user.name} ${user.email} ${user.role}`
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesRole = roleFilter === "all" || user.role === roleFilter;
      return matchesSearch && matchesRole;
    })
  ), [users, search, roleFilter]);

  return (
    <section className="page-panel">
      <div className="page-header">
        <div>
          <p className="eyebrow">Admin</p>
          <h1>User Management</h1>
        </div>
        <button className="ghost-btn" type="button" onClick={fetchUsers}>Refresh</button>
      </div>

      <div className="toolbar">
        <input className="search-input" placeholder="Search users" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="filter-select" value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
          <option value="all">All roles</option>
          <option value="admin">Admin</option>
          <option value="advertiser">Advertiser</option>
          <option value="user">User</option>
        </select>
      </div>

      {message && <p className="status-message">{message}</p>}
      {loading ? <p className="empty-state">Loading users...</p> : null}

      {!loading && (
        <div className="responsive-table">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td><span className="pill">{user.role}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredUsers.length === 0 && <p className="empty-state">No users found.</p>}
        </div>
      )}
    </section>
  );
};

export default AdminUsers;
