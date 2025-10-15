import { productData } from './productData';
import ProductCard from './UI/ProductCard';


interface SingleProductsRelatedProps {
  currentProductId: number;
}

const SingleProductsRelated = ({ currentProductId }: SingleProductsRelatedProps) => {

  return (
    <div className="">
      <div className="mx-auto bg-[var(--color-gray-lite)] dark:bg-[var(--color-bg-dark)] ">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-x-4">
          {productData
            .slice(1, 5)
            .filter((product) => product.id !== currentProductId)
            .map((product) => (
              <ProductCard
                key={product.id}
                productId={product.id}
                productName={product.productName}
                productImg={product.sourceImage}
                productPrice={product.price}
                productIsFavorited={product.isFavorited}
                productTag={product.tag}
              />
            ))}
        </div>
      </div>
    </div>
  );
};

export default SingleProductsRelated;
