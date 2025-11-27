import React from "react";
import { Items } from "./items";
import { Details } from "./Details";

const products = [
  {
    id: 1,
    name: "Cool Sunglasses",
    price: 29,
    emoji: "😎",
    description: "Protect your eyes with style.",
  },
  {
    id: 2,
    name: "Retro Camera",
    price: 199,
    emoji: "📷",
    description: "Capture moments in vintage style.",
  },
  {
    id: 3,
    name: "Headphones",
    price: 89,
    emoji: "🎧",
    description: "Immersive sound experience.",
  },
  {
    id: 4,
    name: "Running Shoes",
    price: 120,
    emoji: "👟",
    description: "Run faster and further.",
  },
  {
    id: 5,
    name: "Backpack",
    price: 45,
    emoji: "🎒",
    description: "Carry your essentials everywhere.",
  },
  {
    id: 6,
    name: "Smart Watch",
    price: 250,
    emoji: "⌚",
    description: "Track your fitness goals.",
  },
  {
    id: 7,
    name: "Coffee Mug",
    price: 15,
    emoji: "☕",
    description: "Start your day right.",
  },
  {
    id: 8,
    name: "Plant",
    price: 25,
    emoji: "🪴",
    description: "Add some green to your room.",
  },
];

const Home = () => {
  return (
    <>
      <div className="flex justify-between h-18 text-shadow-black text-2xl bg-white font-bold border-1 text-blue-500 border-amber-100 shadow-2xl items-center pl-5">
        🛍️ MyStore{" "}
        <div className="flex flex-row gap-5 mr-5 text-xl items-center text-black">
          <p>Home</p> <p>Cart:</p>
        </div>
      </div>
      <div className="flex items-center flex-col p-10 ">
        <p className="text-3xl font-bold ">Welcome to MyStore</p>
        <p className="">Find the best items for your daily life.</p>
      </div>

      <div className="grid grid-cols-4 gap-5 ">
        {products.map((pro) => (
          <Items
            emoji={pro.emoji}
            id={pro.id}
            price={pro.price}
            name={pro.name}
            desc={pro.description}
          />
        ))}
      </div>
    </>
  );
};

export default Home;
