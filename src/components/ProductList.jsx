import { products } from "../data/products";
import ProductCard from "./ProductCard";

function ProductList() {

  return (
    <div 
      className="container"
      id="products"
    >

      <h2 className="heading">
        Latest Technology Products
      </h2>


      <div className="products">

        {
          products.map((product)=>(
            <ProductCard
              key={product.id}
              product={product}
            />
          ))
        }

      </div>

    </div>
  );
}

export default ProductList;