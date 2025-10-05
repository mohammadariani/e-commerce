interface CartItemProps {
  card: {
    src: string;
    title: string;
    cost: number;
    brand: string;
  };
  count: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onDelete: () => void;
}

const CartItem = ({
  card,
  count,
  onIncrement,
  onDecrement,
  onDelete,
}: CartItemProps) => {
  const { src, title, cost, brand } = card;

  return (
    <div className="flex items-center justify-between gap-[32px]">
      <div className="flex items-center justify-center gap-2">
        <img
          src={src}
          alt={title}
          className="w-full max-w-[88px] h-auto rounded"
        />
        <div>
          <div className="text-[var(--color-pink-secondry)]">{title}</div>
          <div>{brand}</div>
          <div>{cost}</div>
        </div>
      </div>
      <div className="flex items-center gap-[16px]">
        <span className="flex items-center gap-1 bg-[Base/Text Field] dark:text-[--color-white] p-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="cursor-pointer inline"
            onClick={onIncrement}
          >
            <polygon points="12,6 6,14 18,14" />
          </svg>
          <span>{count}</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="cursor-pointer inline"
            onClick={onDecrement}
          >
            <polygon points="6,10 18,10 12,18" />
          </svg>
        </span>
        <img
          src="/public/Vector.png"
          alt="trash"
          className="inline cursor-pointer h-[16px] w-[14px]"
          onClick={onDelete}
        />
      </div>
    </div>
  );
};

export default CartItem;
