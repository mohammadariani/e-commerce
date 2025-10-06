// ✔️
// import { CiHeart } from 'react-icons/ci';
import { FaHeart } from 'react-icons/fa';

interface ProductCardProps {
  productId: number;
  productName: string;
  productImg: string;
  productIsFavorited: boolean;
  productPrice: number;
}
const ProductCard = (props: ProductCardProps) => {
  const { productName, productPrice, productImg, productIsFavorited } = props;
  return (
    // card box
    <div className="box-border relative grid w-[350px] h-[296px] gap-2 mt-6 mb-6  rounded-xl  my-6 cursor-pointer hover:shadow-lg hover:scale-101 transition-all duration-200 ease-in-out p-4 bg-[var(--color-white)] dark:bg-[var(--color-bg-dark)]">
      <img
        className="w-[350px] h-[296px]  rounded-lg"
        src={productImg}
        alt={'photos of ' + productName}
      />
      {/* title and price of cards */}
      <div className="flex justify-between items-center  ">
        <h3 className="text-[var(--color-bg-dark)] dark:text-[var(--color-white)]">
          {productName}{' '}
        </h3>
        <p className="bg-[var(--color-pink-secondry)] rounded-xl text-[var(--color-bg-dark] dark:text-[(var(--color-white)] text-center py-1 px-2 my-1 text-[0.5rem]  ">
          {productPrice.toLocaleString()} تومان
        </p>
      </div>
      <p>
        {productIsFavorited ? (
          <FaHeart className=" absolute right-6 top-6 fill-[var(--color-pink-secondry)] cursor-pointer hover:fill-[var(--button-primary)] hover:scale-105 transition-all duration-200 ease-in-out" />
        ) : (
          <FaHeart className="absolute right-6 top-6  fill-[var(--color-gray)] cursor-pointer hover:fill-[var(--button-primary)] hover:scale-105 transition-all duration-200 ease-in-out" />
        )}
      </p>
    </div>
  );
};

export default ProductCard;
