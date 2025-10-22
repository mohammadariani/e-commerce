import { useState } from "react";
import CartItem from "../components/CartItem";
import Button from "../components/UI/Button";
import { useCartContext } from "../context/useCartContext";
export const UserCard = () => {
  const { removeFromCart, cart } = useCartContext();

  const handleDelete = (id: string) => {
    removeFromCart(id);
  };

  const totalPrice = cart.reduce((accumulator, currentValue) => {
    return accumulator + (currentValue.price * currentValue.orderedQuantity);
  }, 0);

  const totalCount = cart.reduce((acc, item) => acc + item.orderedQuantity, 0);

  return (
    <div className="mt-[120px] mx-[285px]">
      <div className="flex flex-col gap-4">
        {cart.map((card) => (
          <CartItem
            key={card._id}
            cards={card}
            count={card.orderedQuantity}
            onIncrement={() => {}}
            onDecrement={() => {}}
            onDelete={() => handleDelete(card._id)}
          />
        ))}
      </div>
      <div className="flex flex-col mt-4 text-black dark:text-white">
        <div>تعداد : ({totalCount})</div>
        <div>قیمت : {totalPrice} تومان</div>
        <Button className=" text-[var(--color-white)] bg-[var(--color-pink-secondry)] py-[8px] px-[32px] cursor-pointer w-[608px] h-[48px] rounded-full mt-2">
          تکمیل خرید
        </Button>
      </div>
    </div>
  );
};
