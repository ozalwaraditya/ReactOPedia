import ProductList2 from "../ProductList2";

function AllProducts() {
  return (
    <ProductList2
      filter={"all"}
      title={"All Products"}
      descriptions={"Complete inventory"}
    />
  );
}

export default AllProducts;
