import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import BookTable from "./components/BookTable";
import NearbyRestaurants from "./components/NearbyRestaurants";

import MenuExperience from "./components/MenuExperience";
import StartersMenu from "./components/StartersMenu";
import MainCourseMenu from "./components/MainCourseMenu";
import SeafoodMenu from "./components/SeafoodMenu";
import DessertsMenu from "./components/DessertsMenu";
import Delivery from "./components/Delivery";
import Checkout from "./components/Checkout";
import PlaceOrder from "./components/PlaceOrder";
import OrderSuccess from "./components/OrderSuccess";
import Locations from "./components/Locations";
import Login from "./components/Login";

import Reservations from "./components/Reservations";
import CustomerRoute from "./components/CustomerRoute";
import TrackOrders from "./components/TrackOrders";
import ManagerDashboard from "./manager/ManagerDashboard";
import Beverages from "./components/Beverages";

import AdminDashboard from "./admin/AdminDashboard";
import AdminRoute from "./components/AdminRoute"; // ✅ make sure this exists

import "./App.css";

function App() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      <Navbar setShowLogin={setShowLogin} />

      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/book-table" element={<BookTable />} />
        <Route path="/nearby" element={<NearbyRestaurants />} />
        <Route path="/view-menus" element={<MenuExperience />} />
        <Route path="/menu/starters" element={<StartersMenu />} />
        <Route path="/menu/mains" element={<MainCourseMenu />} />
        <Route path="/menu/seafood" element={<SeafoodMenu />} />
        <Route path="/menu/desserts" element={<DessertsMenu />} />
        <Route path="/menu/beverages" element={<Beverages />} />

        <Route path="/delivery" element={<Delivery />} />
        <Route path="/locations" element={<Locations />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/place-order" element={<PlaceOrder />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/track-orders" element={<TrackOrders />} />

        {/* CUSTOMER PROTECTED */}
        <Route
          path="/reservations"
          element={
            <CustomerRoute>
              <Reservations />
            </CustomerRoute>
          }
        />

        {/* MANAGER */}
        <Route path="/manager-dashboard" element={<ManagerDashboard />} />

        {/* ADMIN (FIXED ✅) */}
        <Route
          path="/admin-dashboard"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />
      </Routes>

      {/* LOGIN MODAL */}
      {showLogin && (
        <Login onClose={() => setShowLogin(false)} />
      )}
    </>
  );
}

export default App;