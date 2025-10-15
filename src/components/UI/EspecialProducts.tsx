// ✍️
import { useEffect, useState } from 'react';
import { getAllProducts } from '../../api/requests/products';
import ProductCard from '../UI/ProductCard';

import toast from 'react-hot-toast';
import Spinner from './Spinner';
import { Navigate, Route, Routes } from 'react-router-dom';
import UserShopPage from '../../pages/UserShopPage';

const HomePageUserEspecialGrid = () => {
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

  const handleStoreClick = () => {
    <Routes>
      <Route
        path="products"
        element={<UserShopPage />}
      />
      ;
    </Routes>;
  };
  return (
    <div className="mt-16 px-8 mb-16 pb-8 bg-[var(--color-gray-lite)] dark:bg-[var(--color-bg-dark)] rounded-xl">
      <div className="flex justify-between gap-x-8">
        <h1 className="font-bold text-2xl text-[var(--color-bg-dark)] dark:text-[var(--color-white)]">
          محصولات ویژه
        </h1>
        {/* FIXME  */}
        <button
          onClick={handleStoreClick}
          className="bg-[var(--button-primary)] text-[var(--color-bg-dark)] text-[var(--color-white) dark:text-[var(--color-white)] rounded-[1rem] px-[1.5rem] py-[0.5rem] text-[1rem] hover:bg-[var(--color-pink-secondry)] cursor-pointer"
        >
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
        {Array.isArray(products) &&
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
