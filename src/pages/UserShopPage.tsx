// import ProductsPageProductCard from "../components/ProductsPageProductCard";
import FilterUserShop from "../components/FilterUserShop";
import ProductsPageProductCard from "../components/ProductsPageProductCard";
import { useState, useEffect } from "react";
import { getAllProductsPagination } from "../api/requests/products";
import HandlePagePagination from "../components/handlePagePagination";
import { getListCategory } from "../api/requests/filter";
import Input from "../components/UI/Input";

export default function UserShopPage() {
  const [size, setSize] = useState(6);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [products, setProducts] = useState([]);
  const [filterOption, setFilterOption] = useState([]);
  const [price, setPrice] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async (size: number, page: number) => {
      try {
        const data = await getAllProductsPagination(size, page);
        console.log(data);
        setProducts(data.products);
        setFilteredProducts(data.products);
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

  useEffect(() => {
    async function fetchFilterOption() {
      try {
        console.log(1);
        const data = await getListCategory();
        console.log(data);
        setFilterOption(data);
      } catch (err) {
        console.log("have error in filter option ", err);
      }
    }
    fetchFilterOption();
  }, []);

  // filter with price
 useEffect(() => {
    let result = products;
    if (price) {
      result = result.filter((item) => item.price <= price);
    }
    setFilteredProducts(result);
  }, [price, products]);

  return (
    <div className="min-h-screen flex justify-center gap-2 ">
      <div className=" bg-[var(--color-gray)] dark:bg-[var(--color-bg-dark)] h-[650px]  ml-15 mt-4  flex flex-col gap-3  items-center  w-[15%] rounded-xl ">
        <div className="w-[90%]  flex flex-col gap-2 ">
          <div className=" mt-4 px-2 py-3 rounded-full  bg-[var(--color-white)] dark:bg-[var(--color-black)]">
            <p className="text-center text-black dark:text-[var(--color-whit)]">
              فیلتر برند
            </p>
          </div>
        </div>
        <div className="w-full h-[500px] overflow-auto scrollbar-hide  mr-12">
          {filterOption.map((filter) => (
            <FilterUserShop filterId={filter.id} brand={filter.name} />
          ))}
        </div>
        <div className="w-[90%]">
          <div className=" mt-4 px-2 py-3 rounded-full  bg-[var(--color-white)] dark:bg-[var(--color-black)]">
            <p className="text-center text-black dark:text-[var(--color-white)]">
              فیلتر قیمت
            </p>
          </div>
          <div className="mx-auto w-full mt-4 flex flex-col gap-9">
            <Input type="text" placeholder="قیمت را وارد نمایید" onChange={(e)=>setPrice(e.target.value)}/>
            <button className="bg-[var(--color-gray)] dark:bg-[var(--color-bg-dark)] cursor-pointer py-1 px-1.5 rounded-xl hover:bg-gray-400 dark:text-[var(--color-white)] text-[var(--color-black)] border   mr-2 w-[90%] ">
              حذف فیلترها
            </button>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-30">
        <div className="max-w-7xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4 mt-5 ">
          {filteredProducts.map((product) => (
            <ProductsPageProductCard
              key={product.id}
              image={product.image}
              title={product.title}
              brand={product.brand}
              price={product.price}
              description={product.description}
            />
          ))}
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
