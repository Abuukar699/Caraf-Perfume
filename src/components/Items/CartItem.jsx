import hero from '../../assets/hero.jpg'

const CartItem = ({ image, name, price, oldPrice, rating }) => {
  return (
    <div className="max-w-xs rounded overflow-hidden shadow-lg p-4 bg-white">
      <img
        className="w-full h-48 object-cover rounded-md"
        src={hero}
        alt={name}
      />
      <div className="mt-4">
        <h2 className="text-lg font-semibold">{name}</h2>
        <div className="flex items-center mt-1">
          <span className="text-amber-500 font-bold mr-2">{rating} ★</span>
        </div>
        <div className="mt-2">
          <span className="text-lg font-bold">${price}</span>
          {oldPrice && (
            <span className="text-gray-400 line-through ml-2">${oldPrice}</span>
          )}
        </div>
        <button className="mt-4 w-full bg-amber-500 text-white py-2 rounded hover:bg-amber-600 transition">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default CartItem;
