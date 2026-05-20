import React from 'react'
import { Route, Routes, useLocation, Navigate } from 'react-router-dom'
// Existing Imports

import AdminDashboard from './pages/admin/AdminDashboard'
import AdminProducts from './pages/admin/AdminProducts'
import AdminOrders from './pages/admin/AdminOrders'
import AdminUsers from './components/admin/AdminUsers'

import Login from './pages/Login'
import JoinUs from './pages/joinus'
import ProfilePage from './pages/ProfilePage'
import Home from './pages/Home'
import EditProfilePage from './pages/EditProfile'
import Shop from './pages/Shop'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import Checkout from './pages/Checkout'
import Dashboard from './pages/Dashboard'

// Global Components
import Navbar from './components/Navbar'
import ChatDrawer from './components/ChatDrawer'
import About from './pages/About'
import ContactPage from './pages/ContactPage'
import OrderSummary from './pages/OrderSummary'

import TrackOrder from './pages/TrackOrder'
import Success from './pages/Success'


// Ek Protected Route component (Optional but recommended)
const AdminRoute = ({ children }) => {
  const role = localStorage.getItem("role");
  return role === "admin" ? children : <Navigate to="/login" />;
};

const App = () => {
  const location = useLocation();
  const role = localStorage.getItem("role");
  const hideOnPaths = ['/', '/login', '/join'];
  const shouldShowGlobals =
    !hideOnPaths.includes(location.pathname) && role !== "admin";

  return (
    <div className="bg-[#050505] min-h-screen relative antialiased selection:bg-indigo-500 selection:text-white">
      {shouldShowGlobals && <Navbar />}

      <main className="relative z-10">
        <Routes>
          <Route path='/' element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/join" element={<JoinUs />} />

          <Route path="/home" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/order-summary" element={<OrderSummary />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/Success" element={<Success />} />
          <Route path="/track/:id" element={<TrackOrder />} />


          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/editprofile" element={<EditProfilePage />} />

          <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/admin/products" element={<AdminRoute><AdminProducts /></AdminRoute>} />
          <Route path="/admin/orders" element={<AdminRoute><AdminOrders /></AdminRoute>} />
          <Route path="/admin/users" element={<AdminRoute><AdminUsers /></AdminRoute>} />

        </Routes>
      </main>

      {shouldShowGlobals && <ChatDrawer />}
    </div>
  )
}

export default App;