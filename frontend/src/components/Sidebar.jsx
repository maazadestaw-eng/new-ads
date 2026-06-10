import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import {
  BarChart3,
  BadgeCheck,
  Banknote,
  CalendarPlus,
  FilePlus2,
  Gauge,
  Home,
  LayoutDashboard,
  LogOut,
  Megaphone,
  MousePointer2,
  ReceiptText,
  Settings,
  Target,
  Users,
} from 'lucide-react';

const menus = {
  admin: [
    { name: 'Dashboard', path: '/admin/AdminHome', icon: Home },
    { name: 'Users', path: '/admin/adminusers', icon: Users },
    { name: 'Ads', path: '/admin/ads', icon: Megaphone },
    { name: 'Deals', path: '/admin/AdminDeals', icon: ReceiptText },
    { name: 'Payments', path: '/admin/payments', icon: Banknote },
    { name: 'Analytics', path: '/admin/analytics', icon: BarChart3 },
    { name: 'Approvals', path: '/admin/adminapprove', icon: BadgeCheck },
    { name: 'Campaigns', path: '/admin/AdminDashboard', icon: LayoutDashboard },
  ],
  advertiser: [
    { name: 'Home', path: '/advertiser/adverthome', icon: Home },
  
    { name: 'Targeting', path: '/advertiser/targeting', icon: Target },
    { name: 'Payments', path: '/advertiser/payment-reception', icon: Banknote },
    { name: 'Add Ads', path: '/advertiser/ads', icon: CalendarPlus },
    { name: 'Create Campaign', path: '/advertiser/createcampaign', icon: MousePointer2 },
    { name: 'Deals', path: '/advertiser/advertiserdeals', icon: ReceiptText },
    { name: 'My Campaigns', path: '/advertiser/advertiserdashboard', icon: Gauge },
  ],
};

export default function Sidebar({ role: layoutRole }) {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);
  const role = user?.role || layoutRole;
  const menu = menus[role] || [];
  const title = role === 'admin' ? 'Admin Workspace' : 'Advertiser Workspace';
  const initial = (user?.name || user?.email || role || 'U').charAt(0).toUpperCase();

  const handleLogout = () => {
    logout?.();
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <aside className="sidebar" aria-label={`${role || 'Dashboard'} navigation`}>
      <div className="sidebar-header">
        <div className="brand-mark">A</div>
        <div>
          <p className="sidebar-kicker">AMECO Ads</p>
          <h2 className="logo">{title}</h2>
        </div>
      </div>

      <div className="user-box">
        <div className="avatar">{initial}</div>
        <div className="user-text">
          <p>{user?.name || user?.email || 'Signed in user'}</p>
          <span>{role || 'dashboard'}</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {menu.map((item) => {
          const Icon = item.icon || Settings;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
            >
              <Icon size={18} aria-hidden="true" />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <button type="button" className="logout-btn" onClick={handleLogout}>
        <LogOut size={18} aria-hidden="true" />
        <span>Logout</span>
      </button>
    </aside>
  );
}
