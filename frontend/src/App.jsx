import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { Link } from "react-router-dom";
// Public pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./routes/Home";
import ContactUs from "./routes/ContactUs";
import AboutUs from "./routes/AboutUs";
import UserDashboard from "./pages/dashboards/UserDashboard";

// Admin
import AdminUsers from "./pages/dashboards/admin/AdminUsers";
import AdminLayout from "./layouts/Adminlayout";
import Ads from "./pages/dashboards/admin/Ads";
import AdminDeals from "./pages/dashboards/admin/AdminDeals";
import AdminHome from "./pages/dashboards/admin/AdminHome";
import Payments from "./pages/dashboards/admin/Payments";
import Analytics from "./pages/dashboards/admin/analytics";
import Campaigns from "./pages/dashboards/admin/AdminDashboard";
import Adminapprove from "./pages/dashboards/admin/AdminApprove";
// Advertiser
import AdvertiserDashboard from "./pages/dashboards/advertiser/AdvertiserDashboard";
import AdvertiserLayout from "./layouts/AdvertiserLayout";
import Adverthome from "./pages/dashboards/advertiser/Adverthome";
import Targeting from "./pages/dashboards/advertiser/Targeting";
import AdvertiserDeals from "./pages/dashboards/advertiser/AdvertiserDeals";
import SubmitAd from "./pages/dashboards/advertiser/SubmitAd";
import CreateCampaign from "./pages/dashboards/advertiser/CreateCampaign";
import PaymentChecking from "./pages/dashboards/advertiser/PaymentChecking";
import AdminDashboard from "./pages/dashboards/admin/AdminDashboard";
import AddAds from "./pages/dashboards/advertiser/AddAds";
// ✅ MAIN LAYOUT WITH NAVBAR
function MainLayout() {
  return (
    <>
      
      <Outlet />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* MAIN PUBLIC LAYOUT */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<AboutUs />} />
          <Route path="contactus" element={<ContactUs />} />
        </Route>

        {/* AUTH */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ADMIN */}
        <Route path="/admin/*" element={<AdminLayout />}>
          <Route index element={<Navigate to="AdminHome" />} />
          <Route path="AdminHome" element={<AdminHome />} />
          <Route path="ads" element={<Ads />} />
          <Route path="payments" element={<Payments />} />
          <Route path="AdminDeals" element={<AdminDeals />} />
          <Route path="AdminDashboard" element={<AdminDashboard />} />
          <Route path="adminapprove" element={<Adminapprove />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="adminusers" element={<AdminUsers />} />
        </Route>

        {/* ADVERTISER */}
        <Route path="/advertiser/*" element={<AdvertiserLayout />}>
          <Route index element={<Navigate to="adverthome" />} />
          <Route path="adverthome" element={<Adverthome />} />
          <Route path="submitad" element={<SubmitAd />} />
          
          <Route path="targeting" element={<Targeting />} />
          <Route path="payment-reception" element={<PaymentChecking />} />
          <Route path="createcampaign" element={<CreateCampaign />} />
          <Route path="advertiserdashboard" element={<AdvertiserDashboard />} />
          <Route path="advertiserdeals" element={<AdvertiserDeals />} />
          <Route path="userDashboard" element={<UserDashboard />} />
           <Route path="ads" element={<AddAds />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;