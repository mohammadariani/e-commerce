import { useEffect, useState } from 'react';
import ProductCard from '../UI/ProductCard';
import type { Product } from '../productData';
import api from '../../api/axios';

const HomePageUserGrid = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get('/products/allproducts'); // بدون ./
        if (Array.isArray(res.data)) {
          setProducts(res.data);
        } else {
          console.error('Data is not an array:', res.data);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="grid grid-cols-2 px-8 gap-x-8 pt-0  w-[45%] ">
      {products.slice(0, 4).map((product) => (
        <ProductCard
          key={product._id || product.id}
          productId={product._id || product.id}
          productName={product.name}
          productImg={product.image}
          productPrice={product.price}
          productIsFavorited={product.isFavorited || false} // مقدار واقعی
        />
      ))}
    </div>
  );
};

export default HomePageUserGrid;
