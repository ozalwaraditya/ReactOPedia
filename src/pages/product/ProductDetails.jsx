import { useParams, Link, useNavigate } from "react-router-dom";
import { allProducts } from "../../data/products";

function ProductDetails() {
  const { id } = useParams();
  const product = allProducts.find((p) => p.id === parseInt(id));
  const navigate = useNavigate();

  if (!product) {
    return (
      <div>
        <h1>X Product Not Found!</h1>
        <p>Product with Id: - {id} doesn't Exists!!!</p>
        <Link to="/products"></Link>
      </div>
    );
  }

  return (
    <div className="m-3 p-3 border">
      <button
        onClick={() => {
          navigate(-1);
        }}
        className="btn btn-outline-success my-2 "
      >
        - Back to product
      </button>

      <h1>{product.name}</h1>
      <p>Price: ₹{product.price}</p>
      <p>Category: {product.category}</p>
      <p>Dynamic routed from: Id = {product.id}</p>
    </div>
  );
}

export default ProductDetails;
