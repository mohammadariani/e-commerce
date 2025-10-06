// // import iphonePng from "../assets/images/product-test-image.jpg"
// import Button from "../components/ui/Button";

// const ProductsPageProductCard = () => {
//   return (
//     <div className="flex flex-row ">
//       {/* <div>{iphonePng}</div> */}
//       {products.map((product) => {
//         return (
//           <div>
//             {/* description */}
//             <div className="flex flex-row gap-12">
//               <h2>{product.title}</h2>
//               <p>{product.price}</p>
//             </div>
//             <p>{product.description}</p>
//             <div>

//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// };

// export default ProductsPageProductCard;

type ProductCardProps = {
  image: string;
  title: string;
  brand: string;
  price: number | string;
  description: string;
};

import { FaShoppingCart } from "react-icons/fa";
import { FiHeart } from "react-icons/fi";

const ProductsPageProductCard = ({
  image,
  title,
  brand,
  price,
  description,
}: ProductCardProps) => {
  return (
    <div className=" rounded-lg shadow-sm overflow-hidden hover:shadow-md transition w-full h-fit">
      <div className="relative">
        <img src={image} alt={title} className="w-full h-37 object-cover" />
        <span className="absolute bottom-2 right-2 bg-[var(--color-pink-secondry)] text-white text-xs px-2 py-1 rounded-full">
          {brand}
        </span>
        <button className="absolute top-2 right-2 text-gray-400 hover:text-[var(--color-pink-secondry)] transition">
          <FiHeart size={20} />
        </button>
      </div>

      <div className="bg-[#2C2F39] text-white p-3 flex flex-col justify-between min-h-[150px]">
        <div>
          <div className="flex flex-row-reverse justify-between">
            <p className="text-[var(--color-pink-secondry)] text-sm font-semibold mb-1">
              {price} تومان
            </p>
            <h3 className="text-lg font-semibold mb-1">{title}</h3>
          </div>
          <p className="text-gray-300 text-sm line-clamp-2 leading-6">
            {description}
          </p>
        </div>

        <div className="flex flex-row-reverse items-center justify-between mt-3">
          <FaShoppingCart
            size={20}
            className="cursor-pointer text-white hover:text-pink-400 transition"
          />
          <button className="bg-pink-600 hover:bg-pink-700 text-white text-sm px-4 py-1 rounded-md transition">
            مشاهده بیشتر
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductsPageProductCard;
