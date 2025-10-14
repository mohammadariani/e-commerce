// ✍️
import { useEffect, useState } from 'react';
import { getAllProducts } from '../../api/requests/products';
import ProductCard from '../UI/ProductCard';

import type { Product } from '../productData';
import toast from 'react-hot-toast';
import Spinner from './Spinner';

interface HomePageUserEspecialGridProps {
  productData: Product[];
}

const HomePageUserEspecialGrid = ({
  productData,
}: HomePageUserEspecialGridProps) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getAllProducts();
        console.log(data);
        setProducts(data);
      } catch (error) {
        toast.error('خطا در دریافت محصول از سرور');
        console.error('products fetch Error', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col gap-3 items-center justify-center h-screen text-white">
        <Spinner />
        <p className="text-gray-300 mt-2">در حال بارگذاری محصولات...</p>
      </div>
    );
  }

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
        {Array.isArray(products) &&
          products.slice(0, 4).map((product: any) => (
            <ProductCard
              key={product._id || product.id}
              productId={product._id || product.id}
              productName={product.name}
              productImg={product.image}
              productPrice={product.price}
              productIsFavorited={product.isFavorited || false} // مقدار واقعی
            />
          ))}

        {/* ردیف دوم → دو کارت وسط (با ستون‌های خالی دو طرف) */}
        <div></div>
        {Array.isArray(productData) &&
          products.slice(4, 6).map((product: any) => (
            <ProductCard
              key={product._id || product.id}
              productId={product._id || product.id}
              productName={product.name}
              productImg={product.image}
              productPrice={product.price}
              productIsFavorited={product.isFavorited || false} // مقدار واقعی
            />
          ))}

        <div></div>
      </div>
    </div>
  );
};

export default HomePageUserEspecialGrid;
