// import ProductsPageProductCard from "../components/ProductsPageProductCard";
import FilterUserShop from "../components/FilterUserShop";
import ProductsPageProductCard from "../components/ProductsPageProductCard";
import { useState, useEffect } from "react";
import { getAllProductsPagination } from "../api/requests/products";
import HandlePagePagination from "../components/handlePagePagination";
export default function UserShopPage() {
  const [size, setSize] = useState(6);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async (size: number, page: number) => {
      try {
        const data = await getAllProductsPagination(size, page);
        console.log(data);
        setProducts(data.products);
        setTotalPages(data.total);
      } catch (err) {
        console.log("err happend", err);
      }
    };
    fetchProducts(size, page);
  }, [page, size]);
  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) setPage(newPage);
  };

  return (
    <div className="min-h-screen flex justify-center gap-2 ">
      <FilterUserShop />
      <div className="flex flex-col gap-30">
        <div className="max-w-7xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4 mt-5 ">
          {products.map((product, index) => {
            return (
              <ProductsPageProductCard
                key={product._id || `product-${index}`}
                id={product._id}
                image={product.image}
                title={product.title}
                brand={product.brand}
                price={product.price}
                description={product.description}
              />
            );
          })}
        </div>
        <HandlePagePagination
          page={page}
          totalPages={totalPages}
          handlePageChange={handlePageChange}
        />
      </div>
    </div>
  );
}
