// src/components/Pages/Shop.jsx
import React from "react";
import CartItem from '../Items/CartItem';
import hero from "../../assets/hero.jpg";
import product_1 from '../../assets/product-1.jpg'
import product_2 from '../../assets/product-2.jpg'
import product_3 from '../../assets/product-3.jpg'

const products = [
  {
    id: 1,
    name: "Perfume A",
    price: 50,
    oldPrice: 70,
    rating: 4.5,
    image: hero,
  },
  {
    id: 2,
    name: "Perfume B",
    price: 40,
    oldPrice: 60,
    rating: 4.2,
    image: hero,
  },
  {
    id: 3,
    name: "Perfume C",
    price: 30,
    oldPrice: null,
    rating: 4.0,
    image: hero,
  },
  {
    id: 4,
    name: "Perfume D",
    price: 25,
    oldPrice: 35,
    rating: 3.8,
    image: hero,
  },
  {
    id: 5,
    name: "Perfume E",
    price: 60,
    oldPrice: 80,
    rating: 4.7,
    image: hero,
  },
];

const Shop = () => {
  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Shop Our Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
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
  );
};

export default Shop;
