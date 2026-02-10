import hero from '../../assets/hero.jpg';
import Footer from '../Footer/Footer';
import CartItem from '../Items/CartItem';

const products = [
  { id: 1, name: "Perfume A", price: 50, oldPrice: 70, rating: 4.5, image: hero },
  { id: 2, name: "Perfume B", price: 40, oldPrice: 60, rating: 4.2, image: hero },
  { id: 3, name: "Perfume C", price: 30, oldPrice: null, rating: 4.0, image: hero },
  { id: 4, name: "Perfume D", price: 25, oldPrice: 35, rating: 3.8, image: hero },
  { id: 5, name: "Perfume E", price: 60, oldPrice: 80, rating: 4.7, image: hero },
  { id: 6, name: "Perfume F", price: 55, oldPrice: 75, rating: 4.6, image: hero },
];

function Home() {
  return (
    <> 
      {/* Hero Section */}
      <div className="relative w-full h-screen flex flex-col justify-center items-center overflow-hidden">
        <img 
          src={hero} 
          alt="Hero" 
          className="w-full h-full object-cover absolute top-0 left-0 z-0"
        />
        <div className="absolute top-0 left-0 w-full h-full bg-black/40 z-10"></div>
        <div className="relative z-20 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-white mt-20">
            Welcome to Carfi <span className='text-amber-300'>Perfume</span>
          </h1>
          <p className="text-lg md:text-2xl text-white mb-8">
            Discover amazing things with us!
          </p>
          <button className="px-6 py-3 rounded bg-amber-500 text-black font-semibold hover:bg-amber-600 transition">
            See for More
          </button>
        </div>
      </div>

      {/* Featured Products */}
      <div className="p-8 bg-gray-100 min-h-screen">
        <h2 className="text-3xl font-bold mb-6 text-center">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {products.slice(0, 4).map((product) => (
            <CartItem
              key={product.id}
              name={product.name}
              price={product.price}
              oldPrice={product.oldPrice}
              rating={product.rating}
              image={product.image}
            />
          ))}
        </div>
      </div>

      <Footer/>
    </>
  );
}

export default Home;
