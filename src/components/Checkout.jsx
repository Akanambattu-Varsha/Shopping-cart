import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Checkout() {

  const { cart } = useContext(CartContext);

  const handleCheckout = () => {
    alert("Order placed successfully! 🎉");
  };

  return (
    <div className="checkout">

      <button
        disabled={cart.length === 0}
        onClick={handleCheckout}
      >
        Proceed to Checkout
      </button>

    </div>
  );
}

export default Checkout;