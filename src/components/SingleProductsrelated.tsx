import { useEffect, useState } from "react";
import { productData } from "./productData";
import ProductCard from "./UI/ProductCard";
import getProductCategory from "../api/requests/productCategory";
import getSingleProducts from "../api/requests/singleProduct";

const SingleProductsRelated = ({ currentProductId }) => {
  const [currentCategory, setCurrentCategory] = useState("");
  const [allProduct, setAllProduct] = useState([]);
  useEffect(() => {
    const fetchCategoryFromProduct = async (productId) => {
      try {
        const productData = await getSingleProducts(productId);
        console.log("Product data:", productData);

        if (productData && productData.category) {
          const categoryData = await getProductCategory(productData.category);
          console.log("Category data:", categoryData.name);

          if (categoryData && categoryData.name) {
            setCurrentCategory(categoryData.name);
          } else {
            setCurrentCategory("دسته‌بندی نامشخص");
          }
        } else {
          setCurrentCategory("دسته‌بندی نامشخص");
          console.warn("Product has no category");
        }
      } catch (err) {
        console.log("Error fetching category:", err);
        setCurrentCategory("دسته‌بندی نامشخص");
      }
    };

    if (currentProductId) {
      fetchCategoryFromProduct(currentProductId);
    }
  }, [currentProductId]);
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
