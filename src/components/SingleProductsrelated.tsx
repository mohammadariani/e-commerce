import { useEffect, useState } from "react";
import { productData } from "./productData";
import ProductCard from "./UI/ProductCard";
import getProductCategory from "../api/requests/productCategory";
import getSingleProducts from "../api/requests/singleProduct";
import { getAllProducts } from "../api/requests/products";

const SingleProductsRelated = ({ currentProductId }) => {
  const [currentCategory, setCurrentCategory] = useState("");
  const [allProduct, setAllProduct] = useState([]);
  useEffect(() => {
    const fetchCategoryFromProduct = async (productId) => {
      try {
        const productData = await getSingleProducts(productId);
        //console.log("Product data:", productData);

        if (productData && productData.category) {
          const categoryData = await getProductCategory(productData.category);
          console.log("Category data:", categoryData.name);

          if (categoryData && categoryData.name) {
            setCurrentCategory(categoryData._id);
          }
        }
      } catch (err) {
        console.log("Error fetching category:", err);
        setCurrentCategory("دسته‌بندی نامشخص");
      }
    };
    const fetchAllProducts = async () => {
      try {
        const allproductdata = await getAllProducts();
        if (allproductdata) {
          setAllProduct(allproductdata);
        }
      } catch (err) {
        console.log("got err while fetching all product data", err);
      }
    };
    fetchAllProducts();

    if (currentProductId) {
      fetchCategoryFromProduct(currentProductId);
    }
  }, [currentProductId]);
  const filteredProductsByCategory = allProduct.filter(
    (item) =>
      item.category?._id === currentCategory && item._id !== currentProductId
  );
  useEffect(() => {
    console.log("current prdct detail", currentCategory);
    console.log("all data detail", allProduct);
    if (!allProduct.length || !currentCategory) return;

    const filteredProductsByCategory = allProduct.filter(
      (item) =>
        item.category?._id === currentCategory && item._id !== currentProductId
    );

    console.log("filtered data", filteredProductsByCategory);
  }, [currentCategory, allProduct, currentProductId]);

  return (
    <div className="">
      <div className="mx-auto bg-[var(--color-gray-lite)] dark:bg-[var(--color-bg-dark)] ">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 justify-center">
          {filteredProductsByCategory
            .slice(0, 5)
            .filter((product) => product._id !== currentProductId)
            .map((product) => (
              <ProductCard
                key={product.id}
                productId={product._id}
                productName={product.name}
                productImg={product.image}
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
