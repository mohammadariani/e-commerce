// ✍️

import React from 'react';
import ProductCard from '../UI/ProductCard';
import type { Product } from '../productData';

interface HomePageUserGridProps {
  productData: Product[];
}

const HomePageUserGrid = ({ productData }: HomePageUserGridProps) => {
  return (
    // chanege color of class bg-amber-400
    <div className="grid grid-cols-2 px-8 gap-x-8 pt-0  w-[45%] ">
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
    </div>
  );
};

export default HomePageUserGrid;
