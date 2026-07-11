import { useContext } from "react";
import { CartContext } from "../context/CartContext";


function Cart(){

 const {cart} = useContext(CartContext);


 const total = cart.reduce(
   (sum,item)=>
   sum + item.price * item.quantity,
   0
 );
 return(

 <div className="cart">

   <h2>
     🛒 Shopping Cart
   </h2>


   {
    cart.length === 0 ?

    <p>
      Cart is empty
    </p>

    :

    cart.map(item=>(

      <div className="cartItem" key={item.id}>

        <span>
          {item.image} {item.name}
        </span>

        <span>
          Qty: {item.quantity}
        </span>

        <span>
          ₹{item.price * item.quantity}
        </span>

      </div>

    ))
   }


   <h3>
     Total: ₹{total}
   </h3>


 </div>

 );

}

export default Cart;