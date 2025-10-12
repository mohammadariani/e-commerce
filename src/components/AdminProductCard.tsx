import Button from "./UI/Button";
interface Products {
  id: number;
  image: string;
  title: string;
  brand: string;
  price: string;
  description: string;
  date: string;
}

const AdminProductCard = ({
  id,
  image,
  title,
  brand,
  price,
  description,
  date,
}: Products) => {
  return (
    <div className="flex flex-row dark:bg-[var(--color-gray-primary)] bg-[var(--color-gray-lite)] p-6 rounded-md gap-7 ">
      <div className="w-1/4 h-40">
        <img className="w-40 h-full  object-contain" src={image} alt="product" />
      </div>
      <div className="flex flex-col  gap-3">
        <div className="flex justify-between items-center">
          <h2 className=" font-medium text-2xl align-middle text-[var(--color-black)] dark:text-[var(--color-white)]  ">{title}</h2>
          <p className="text-[var(--color-gray-card)] text-xs">
            {date}
          </p>
        </div>
        <div className="mb-3">
          <p className="w-[80%] text-[var(--color-gray-card)] text-sm font-medium">
            {description}
          </p>
        </div>
        <div className="flex justify-between items-center">
          <Button
            children="مشاهده بیشتر"
            className="bg-[var(--button-primary)] rounded-md px-2 py-2"
          />
          <p className="dark:text-[var(--color-white)] text-[var(--color-black)]">{price} تومان</p>
        </div>
      </div>
    </div>
  );
};

export default AdminProductCard;
