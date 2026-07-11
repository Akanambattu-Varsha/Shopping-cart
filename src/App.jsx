import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import Footer from "./components/Footer";

import "./App.css";


function App(){

  return(
    <>
      <Navbar />
      <Hero />
      <ProductList />
      <Cart />
      <Checkout />
      <Footer />
    </>
  );
}

export default App;