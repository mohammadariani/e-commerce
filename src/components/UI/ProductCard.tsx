// ✔️
// import { CiHeart } from 'react-icons/ci';
import { useState } from 'react';
import { FaHeart } from 'react-icons/fa';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  productId: number;
  productName: string;
  productImg: string;
  productIsFavorited: boolean;
  productPrice: number;
}
const ProductCard = (props: ProductCardProps) => {
  const {
    productId,
    productName,
    productImg,
    productIsFavorited,
    productPrice,
  } = props;

  const storageKey = `favorite-${productId}`;

  const [isFavorited, setIsFavorited] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    return saved !== null ? saved === 'true' : productIsFavorited;
  });

  const handleFavoriteToggle = () => {
    const newState = !isFavorited;
    setIsFavorited(newState);
    localStorage.setItem(storageKey, newState.toString());
  };
  return (
    <Link
      to={`/products/${productId}`}
      className=" relative grid w-[350px] h-[296px] gap-2 mt-6 mb-6  rounded-3xl  my-6 cursor-pointer hover:shadow-lg hover:scale-101 transition-all duration-200 ease-in-out  bg-[var(--color-white)] dark:bg-[var(--color-bg-dark)]"
    >
      {/* DONE size of image  */}
      <img
        className="w-full  h-[296px] mx-auto dark:bg-[var(--color-darkGray-bgCard)] object-contain rounded-xl "
        src={productImg}
        alt={'photos of ' + productName}
      />
      <div className="flex justify-between items-center ">
        <h3 className="text-[var(--color-bg-dark)] dark:text-[var(--color-white)]">
          {productName}{' '}
        </h3>
        <p className="bg-[var(--color-pink-secondry)] rounded-xl text-[var(--color-bg-dark] dark:text-[(var(--color-white)] text-center py-1 px-2 my-1 text-[0.5rem]  ">
          {productPrice.toLocaleString()} تومان
        </p>
      </div>
      <p>
        <button
          onClick={(e) => {
            e.preventDefault();
            handleFavoriteToggle();
          }}
        >
          {isFavorited ? (
            <FaHeart className=" absolute right-8 top-5 fill-[var(--color-pink-secondry)] cursor-pointer hover:fill-[var(--button-primary)] scale-125 hover:scale-105 transition-all duration-200 ease-in-out" />
          ) : (
            <FaHeart className="absolute right-8 top-5  fill-[var(--color-gray)] cursor-pointer hover:fill-[var(--button-primary)] scale-125  hover:scale-105 transition-all duration-200 ease-in-out" />
          )}
        </button>
      </p>
    </Link>
  );
};

export default ProductCard;
