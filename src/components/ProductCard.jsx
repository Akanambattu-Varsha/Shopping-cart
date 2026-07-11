import { useContext } from "react";
import { CartContext } from "../context/CartContext";


function ProductCard({product}){

 const {addToCart} = useContext(CartContext);


 return(

  <div className="card">

    <div className="image">
      {product.image}
    </div>


    <h3>
      {product.name}
    </h3>


    <p className="price">
      ₹{product.price}
    </p>


    <p className="rating">
      {product.rating}
    </p>


    <button 
      className="addBtn"
      onClick={()=>addToCart(product)}
    >
      Add To Cart
    </button>


  </div>

 );

}

export default ProductCard;