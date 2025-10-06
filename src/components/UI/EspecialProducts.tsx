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
    <div className="mt-16 px-8 mb-16 pb-8">
      <div className="flex justify-between gap-x-8">
        <h1 className="font-bold text-2xl">محصولات ویژه</h1>
        <button className="bg-[var(--button-primary)] text-[var(--color-white)] rounded-[2rem] px-[0.5rem] py-[1rem] text-[1rem] hover:bg-[var(--color-pink-secondry)] hover:cursor-pointer hover:transition: background-color 0.3s ease;">
          فروشگاه
        </button>
      </div>

      {/* 🟢 Product Grid */}
      <div className="grid grid-cols-4 gap-x-16 gap-y-10 mt-8 ">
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
