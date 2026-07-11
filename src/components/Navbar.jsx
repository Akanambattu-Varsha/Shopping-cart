import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar(){

  const { cart } = useContext(CartContext);

  const count = cart.reduce(
    (total,item)=> total + item.quantity,
    0
  );

  return(
    <nav className="navbar">

      <div className="logo">
        PinkTech Store 💗
      </div>

      <div className="cartCount">
        🛒 Cart
        <span>{count}</span>
      </div>

    </nav>
  );
}

export default Navbar;