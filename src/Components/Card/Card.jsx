import { Check } from 'lucide-react';

const Card = ({ item }) => {
  const { name, price, description, features } = item;
  return (
    <div className="flex flex-col  bg-gray-100 mb-5 p-5 drop-shadow-xl rounded-4xl">
      <h2 className="text-4xl font-bold">Get Our Membership</h2>
      <h3 className="font-bold text-2xl">{name}</h3>
      <p className="font-medium mb-2 ">${price}/Monthly </p>

      <div className="mt-6 mb-2 flex-1 bg-amber-400 p-2 rounded-xl">
        <p>{description}</p>
        {features.map((feature, index) => (
          <span  key={index} 
           className="flex gap-2 ">
            <Check className="text-green-500 " />

            <p >{feature}</p>
          </span>
        ))}
      </div>

      <button className="btn bg-black text-white w-full rounded-3xl">
        Buy Now
      </button>
    </div>
  );
};

export default Card;
