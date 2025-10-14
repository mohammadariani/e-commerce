import HomePageUserGrid from '../components/UI/HomePageUserGrid';
// import { productData } from '../components/productData';
// import ProductSlider from '../components/UI/ProductSlider';
// import EspecialProducts from '../components/UI/EspecialProducts';

import { getAllProducts } from '../api/requests/products';
import Spinner from '../components/UI/Spinner';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

const HomePageUser = () => {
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
    <div className="w-[95%] mb-24 mt-4 mx-auto justify-between ">
      <section className="flex justify-between items-start mb-8">
        <HomePageUserGrid productData={products} />
        {/* <ProductSlider productData={products} /> */}
      </section>
      {/* <EspecialProducts productData={products} /> */}
    </div>
  );
};

export default HomePageUser;
