import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Contact from "../pages/Contact";
import NotFound from "../pages/NotFound";
import ProductList from "../pages/product/ProductList";
import ProductDetails from "../pages/product/ProductDetails";
import AllProducts from "../pages/product/categories/AllProducts";
import Electronics from "../pages/product/categories/Electronics";
import Books from "../pages/product/categories/Books";
import ProductLayout from "../Layouts/ProductLayout";
import Clothings from "../pages/product/categories/Clothings";
import AdminPortal from "../pages/admin/AdminPortal";
import Login from "../pages/auth/Login";
import CustomerPortal from "../pages/customer/CustomerPortal";
import ProtectedRoutes from "./ProtectedRoutes";
import RoleBasedRoutes from "./RoledBasedRoutes";

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/contacts" element={<Contact />} />
      {/* <Route path="/products1" element={<ProductList />} /> */}

      {/* Nested-Routes */}
      <Route path="/products" element={<ProductLayout />}>
        <Route index element={<AllProducts />} />
        <Route path="electronics" element={<Electronics />} />
        <Route path="clothings" element={<Clothings />} />
        <Route path="books" element={<Books />} />
      </Route>

      {/* User will only route here only when logged into the application */}
      <Route
        path="/product/:id"
        element={
          <ProtectedRoutes>
            <ProductDetails />
          </ProtectedRoutes>
        }
      />
      <Route
        path="/customer"
        element={
          <RoleBasedRoutes allowedRoles={["customer"]}>
            <CustomerPortal />
          </RoleBasedRoutes>
        }
      />

      <Route
        path="/admin"
        element={
          <RoleBasedRoutes allowedRoles={["admin"]}>
            <AdminPortal />
          </RoleBasedRoutes>
        }
      />

      {/* <Route path="/customer" element={<CustomerPortal />} /> */}
      <Route path="/login" element={<Login />} />
      {/* <Route path="/admin" element={<AdminPortal />} /> */}
      <Route path="/*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRouter;
