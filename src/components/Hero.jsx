function Hero() {

  const scrollToProducts = () => {
    const section = document.getElementById("products");

    if(section){
      section.scrollIntoView({
        behavior:"smooth"
      });
    }
  };


  return (
    <section className="hero">

      <h1>
        💗 Welcome to PinkTech Store
      </h1>

      <p>
        Explore the latest technology products at amazing prices.
      </p>

      <button 
        className="shopBtn"
        onClick={scrollToProducts}
      >
        Shop Now 🚀
      </button>

    </section>
  );
}

export default Hero;