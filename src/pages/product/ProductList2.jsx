import { Link } from "react-router-dom";
import { allProducts } from "../../data/products";

function ProductList2({ filter, title, descriptions }) {
  const getFilteredProducts = () => {
    if (filter == "all") {
      return allProducts;
    } else {
      return allProducts.filter((p) => p.category === filter);
    }
  };
  return (
    <div className="py-2">
      <h2>{title}</h2>
      <p>{descriptions}</p>
      <div className="mt-3">
        <div className="mt-3">
          {getFilteredProducts().map((product) => {
            return (
              <div key={product.id} className="border rounded p-3 mb-3">
                <h3>{product.name}</h3>
                <p>Price : ₹{product.price}</p>
                <p>Category : {product.category}</p>
                <Link
                  to={`/product/${product.id}`}
                  className="btn btn-outline-success"
                >
                  View Details
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default ProductList2;
