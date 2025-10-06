import React from 'react';
import ProductCard from '../components/UI/ProductCard'; // Assuming ProductCard is the component for displaying each item
import type { Product } from '../components/productData'; // Using TypeScript type definition

// 1. Define the props interface for type safety
interface FavoritePageProps {
  productData: Product[];
}

// 2. Define the functional component
const FavoritePage = ({ productData }: FavoritePageProps) => {
  // 3. Use the filter method to select only the favorited products (Week 3 JS)
  const favoriteProducts = productData.filter((product) => product.isFavorited);

  // 4. Check if there are any favorites to display
  if (favoriteProducts.length === 0) {
    return (
      <div className="flex justify-center items-center h-40 bg-[var(--color-gray-lite)] dark:bg-[var(--color-bg-dark)]">
        <p className="text-lg text-gray-500">محصول مورد علاقه‌ای یافت نشد</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-8 py-12 bg-[var(--color-gray-lite)] dark:bg-[var(--color-bg-dark)]">
      <h2 className="text-3xl font-bold mb-8"></h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {/* 6. Map over the filtered array to render ProductCard (Week 3 JS) */}
        {favoriteProducts.map((product) => (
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
    </div>
  );
};

export default FavoritePage;
