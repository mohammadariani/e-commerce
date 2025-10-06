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

    <div className="box-border relative grid w-[350px] h-[296px] gap-2 mt-6 mb-6  rounded-xl  my-6   ">
      <img
        className="w-[350px] h-[296px] rounded-lg"
        src={productImg}
        alt={'photos of ' + productName}
      />
      <div className="flex justify-between my-2 ">
        <h3 className="">{productName} </h3>
        <p className="bg-[var(--color-pink-secondry)] rounded-xl text-[var(--color-white)] text-center p-2 text-[0.5rem] hover:bg-[var(--color-pink-secondry)] hover:cursor-pointer">
          {productPrice.toLocaleString()} تومان
        </p>
      </div>
      <p>
        {productIsFavorited ? (
          <FaHeart className=" absolute right-4 top-4 fill-[var(--color-pink-secondry)] cursor-pointer hover:fill-[var(--color-gray)]" />
        ) : (
          <FaHeart className="absolute right-4 top-4  fill-[var(--color-gray)] cursor-pointer hover:fill-[var(--button-primary)]" />
        )}
      </p>
    </div>
  );
};

export default ProductCard;
