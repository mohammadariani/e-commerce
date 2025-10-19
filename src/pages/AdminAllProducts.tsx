import AdminProductCard from "../components/AdminProductCard";
import { useEffect, useState } from "react";

import toast from "react-hot-toast";
import { getAllProductsPagination } from "../api/requests/products";

export default function AdminAllProducts() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [size] = useState(6);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);



  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const data = await getAllProductsPagination(size, page);

        setProducts(data.products);
        setTotalPages(data.total || 1);
      } catch (error) {
        console.error("Error fetching products:", error);
        toast.error("خطا در دریافت محصولات!");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [page, size]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="w-12 h-12 border-4 border-pink-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) setPage(newPage);
  };



const AdminAllProducts = () => {
  const products = [
    {
      id: 1,
      image:
       "https://fastly.picsum.photos/id/866/200/300.jpg?hmac=rcadCENKh4rD6MAp6V_ma-AyWv641M4iiOpe1RyFHeI",
      title: "Apple iPhone 14 Pro",
      brand: "Apple",
      price: "۱۰,۰۰۰",
      description:
        "آیفون 14 پرو دارای صفحه‌نمایش 6.1 اینچی Super Retina XDR است که تجربه بصری فوق‌العاده‌ای را ارائه می‌دهد.",
      date: "24ابان1404",
    },
    {
      id: 2,
      image:
        "https://fastly.picsum.photos/id/866/200/300.jpg?hmac=rcadCENKh4rD6MAp6V_ma-AyWv641M4iiOpe1RyFHeI",
      title: "Apple iPhone 14 Pro",
      brand: "Apple",
      price: "۱۰,۰۰۰",
      description:
        "آیفون 14 پرو با طراحی زیبا و عملکرد قدرتمند برای کاربرانی که بهترین را می‌خواهند.",
      date: "24ابان1404",
    },
    {
      id: 3,
      image:"https://fastly.picsum.photos/id/866/200/300.jpg?hmac=rcadCENKh4rD6MAp6V_ma-AyWv641M4iiOpe1RyFHeI",
      title: "Apple iPhone 14 Pro",
      brand: "Apple",
      price: "۱۰,۰۰۰",
      description:
        "این مدل جدید از آیفون با قابلیت‌های پیشرفته‌ی دوربین و پردازنده سریع‌تر ارائه می‌شود.",
      date: "24ابان1404",
    },
    {
      id: 4,
      image:"https://fastly.picsum.photos/id/866/200/300.jpg?hmac=rcadCENKh4rD6MAp6V_ma-AyWv641M4iiOpe1RyFHeI",
      title: "Apple iPhone 14 Pro",
      brand: "Apple",
      price: "۱۰,۰۰۰",
      description:
        "صفحه‌نمایش فوق روشن و کیفیت ساخت بالای آیفون 14 پرو آن را در صدر بازار قرار داده است.",
        date: "24ابان1404",
    },
    {
      id: 5,
      image:"https://fastly.picsum.photos/id/866/200/300.jpg?hmac=rcadCENKh4rD6MAp6V_ma-AyWv641M4iiOpe1RyFHeI",
      title: "Apple iPhone 14 Pro",
      brand: "Apple",
      price: "۱۰,۰۰۰",
      description:
        "این گوشی با دوربین فوق‌العاده و سیستم‌عامل iOS تجربه‌ای روان و لذت‌بخش فراهم می‌کند.",
        date: "24ابان1404",
    },
    {
      id: 6,
      image:
        "https://fastly.picsum.photos/id/866/200/300.jpg?hmac=rcadCENKh4rD6MAp6V_ma-AyWv641M4iiOpe1RyFHeI",
      title: "Apple iPhone 14 Pro",
      brand: "Apple",
      price: "۱۰,۰۰۰",
      description:
        "یکی از بهترین گوشی‌های سال با کیفیت ساخت بی‌نظیر و امکانات فوق‌العاده.",
      date: "24ابان1404",
    },
  ];




  return (
      

    <div className="flex justify-center items-center mt-10 ">
      <div className="grid grid-cols-2 gap-9 w-[90%]  max-w-7xl mx-auto">
        {products.map((product) => (
          <div key={product.id}>
            <AdminProductCard
              image={product.image}
              id={product.id}
              title={product.title}
              price={product.price}
              description={product.description}
              date={product.date}
              brand={product.brand}
            />
          </div>
        ))}
      </div>

           
           <div className="flex items-center justify-center gap-3 mt-4">
      <button
        onClick={() => handlePageChange(page - 1)}
        disabled={page === 1}
        className={`px-4 py-2 rounded-md border transition-all duration-200 ${
          page === 1
            ? "text-gray-500 border-gray-600 cursor-not-allowed"
            : "border-pink-600 text-pink-600 hover:bg-pink-600 hover:text-white"
        }`}
      >
        قبلی
      </button>

      {/* شماره صفحات */}
      <div className="flex gap-2">
        {Array.from({ length: totalPages }, (_, index) => {
          const pageNumber = index + 1;
          return (
            <button
              key={pageNumber}
              onClick={() => handlePageChange(pageNumber)}
              className={`w-9 h-9 rounded-md text-sm font-medium transition-all duration-200 ${
                page === pageNumber
                  ? "bg-pink-600 text-white"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              {pageNumber}
            </button>
          );
        })}
      </div>

      <button
        onClick={() => handlePageChange(page + 1)}
        disabled={page === totalPages}
        className={`px-4 py-2 rounded-md border transition-all duration-200 ${
          page === totalPages
            ? "text-gray-500 border-gray-600 cursor-not-allowed"
            : "border-pink-600 text-pink-600 hover:bg-pink-600 hover:text-white"
        }`}
      >
        بعدی
      </button>
    </div>





    </div>
  );
}};


export default AdminAllProducts;
