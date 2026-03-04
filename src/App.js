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

import AdminLayout from "./admin/AdminLayout";
import Dashboard from "./admin/Dashboard";
import AdminRoute from "./admin/AdminRoute";
import ReservationTable from "./components/ReservationTable";
import Reservations from "./components/Reservations";
import CustomerRoute from "./components/CustomerRoute";
import TrackOrders from "./components/TrackOrders";


import "./App.css";

function App() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      <Navbar setShowLogin={setShowLogin} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book-table" element={<BookTable />} />
        <Route path="/nearby" element={<NearbyRestaurants />} />
        <Route path="/view-menus" element={<MenuExperience />} />
        <Route path="/menu/starters" element={<StartersMenu />} />
        <Route path="/menu/mains" element={<MainCourseMenu />} />
        <Route path="/menu/seafood" element={<SeafoodMenu />} />
        <Route path="/menu/desserts" element={<DessertsMenu />} />
        <Route path="/delivery" element={<Delivery />} />
        <Route path="/locations" element={<Locations />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/place-order" element={<PlaceOrder />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/track-orders" element={<TrackOrders />} />
        <Route
        path="/reservations"
        element={
        <CustomerRoute>
        <Reservations />
        </CustomerRoute>
    }
/>

        {/* Admin Protected Routes */}
        <Route
          path="/admin-dashboard"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          <Route index element={<Dashboard />} />
        </Route>
      </Routes>

      {showLogin && (
        <Login onClose={() => setShowLogin(false)} />
      )}
    </>
  );
}

export default App;