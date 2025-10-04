import { useState } from "react";
import CartItem from "../components/CartItem";
import Button from './../components/UI/Button';


export const UserCard = () => {
  const cards = [
    {
      src: "../assets/images/refurb-iphone-14-pro-spaceblack-202404.png",
      title: "Apple iPhone 14 Pro",
      brand: "Apple",
      cost: 10000,
    },
    {
      src: "../assets/images/refurb-iphone-14-pro-spaceblack-202404.png",
      title: "Apple iPhone 14 Pro Gold",
      brand: "Apple",
      cost: 12000,
    },
    {
      src: "../assets/images/refurb-iphone-14-pro-spaceblack-202404.png",
      title: "Apple iPhone 14 Pro Silver",
      brand: "Apple",
      cost: 11000,
    },
  ];

  const [counts, setCounts] = useState(cards.map(() => 0));

  const handleIncrement = (index: number) => {
    const newCounts = [...counts];
    newCounts[index]++;
    setCounts(newCounts);
  };

  const handleDecrement = (index: number) => {
    const newCounts = [...counts];
    if (newCounts[index] > 0) newCounts[index]--;
    setCounts(newCounts);
  };

  const totalPrice = counts.reduce((sum, c, i) => sum + c * cards[i].cost, 0);

  const totalCount = counts.reduce((sum, c) => sum + c, 0);

  return (
    <div className="mt-[120px] mx-[285px]">
      <div>
        {cards.map((card, index) => (
          <CartItem
            key={index}
            card={card}
            count={counts[index]}
            onIncrement={() => handleIncrement(index)}
            onDecrement={() => handleDecrement(index)}
          />
        ))}
      </div>
      <div className="flex flex-col gap-4">
        <div>تعداد :{totalCount}</div>
        <div>{totalPrice} تومان</div>
        <Button className=" text-white p-2 rounded cursor-pointer w-[608px] h-[48px] text-[--color-white]">
          تکمیل خرید
        </Button>
      </div>
    </div>
  );
};
