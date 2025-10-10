// ✍️
import ProductCard from '../UI/ProductCard';

import type { Product } from '../productData';

interface HomePageUserEspecialGridProps {
  productData: Product[];
}

const HomePageUserEspecialGrid = ({
  productData,
}: HomePageUserEspecialGridProps) => {
  return (
    <div className="mt-16 px-8 mb-16 pb-8 bg-[var(--color-gray-lite)] dark:bg-[var(--color-bg-dark)] rounded-xl">
      <div className="flex justify-between gap-x-8">
        <h1 className="font-bold text-2xl text-[var(--color-bg-dark)] dark:text-[var(--color-white)]">
          محصولات ویژه
        </h1>
        {/* REVIEW من اینجا باید بیام کامپوننت باتن رو با دو تا پراپز ورودی و اکشن بسازم و بهش پاس بدم  */}
        <button className="bg-[var(--button-primary)] text-[(var(--color-bg-dark)] dark:text-[(var(--color-white)] rounded-[1rem] px-[1.5rem] py-[0.1rem] text-[1rem] hover:bg-[var(--color-pink-secondry)] hover:cursor-pointer ">
          فروشگاه
        </button>
      </div>

      {/* 🟢 Product Grid */}
      <div className="grid grid-cols-4  ">
        {/* ردیف اول (۴ کارت کامل) */}
        {Array.isArray(productData) &&
          productData.slice(0, 4).map((product) => (
            <ProductCard
              key={product.id}
              productId={product.id}
              productName={product.productName}
              productImg={product.sourceImage}
              productPrice={product.price}
              productIsFavorited={!!product.isFavorited}
            />
          ))}

        {/* ردیف دوم → دو کارت وسط (با ستون‌های خالی دو طرف) */}
        <div></div>
        {Array.isArray(productData) &&
          productData.slice(4, 6).map((product) => (
            <ProductCard
              key={product.id}
              productId={product.id}
              productName={product.productName}
              productImg={product.sourceImage}
              productPrice={product.price}
              productIsFavorited={!!product.isFavorited}
            />
          ))}
        <div></div>
      </div>
    </div>
  );
};

export default HomePageUserEspecialGrid;
