import { NavLink, Outlet } from "react-router-dom";

function ProductLayout() {
  return (
    <div className="container-fluid">
      <h1 className="mb-3">Products</h1>
      <p>Browse our complete product catalog</p>

      <nav className="mb-3 border rounded">
        <div className="p-3 d-flex gap-2 flex-wrap">
          <NavLink to="/products" end className="btn btn-outline-success">
            All Products
          </NavLink>

          <NavLink to="/products/books" className="btn btn-outline-success">
            Books
          </NavLink>

          <NavLink to="/products/clothings" className="btn btn-outline-success">
            Clothings
          </NavLink>

          <NavLink to="/products/electronics" className="btn btn-outline-success">
            Electronics
          </NavLink>
        </div>
      </nav>

      <Outlet />
    </div>
  );
}

export default ProductLayout;
