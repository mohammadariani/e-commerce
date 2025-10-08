import { useState } from "react";
import ProductCard from "../components/UI/ProductCard";



const FavoritePage = () => {
  const [products] = useState([
    {
      id: 1,
      title: "Apple iPhone 14 Pro ",
      price: 1000000,
      description:
        "آیفون 14 پرو دارای صفحه نمایش Super Retina XDR، تراشه A16 Bionic و سیستم دوربین سه گانه.",
      rate: 4.8,
      count: 52,
      available: 87,
      brand: "Apple",
      updatedAt: "چند لحظه قبل",
      comments: 4252,
      image: "/public/phone1.webp",
      isFavorite: false,
    },
    {
      id: 2,
      title: "Apple iPad Pro 12.9-inch",
      price: 450000,
      description: "آیپد پرو با نمایشگر بزرگ و کارایی بالا برای تولید محتوا.",
      rate: 4.6,
      count: 10,
      available: 22,
      brand: "Apple",
      updatedAt: "یک ساعت قبل",
      comments: 102,
      image: "/public/phone2.webp",
      isFavorite: true,
    },
    {
      id: 3,
      title: "Samsung Galaxy S23 ",
      price: 850000,
      description:
        "موبایل پرچمدار با دوربین قوی و صفحه نمایش با نرخ تازه‌سازی بالا.",
      rate: 4.5,
      count: 34,
      available: 32,
      brand: "Samsung",
      updatedAt: "دیروز",
      comments: 310,
      image: "/public/phone3.jpg",
      isFavorite: false,
    },
    {
      id: 4,
      title: "Xiaomi Redmi Note 12",
      price: 120000,
      description: "گوشی اقتصادی با باتری بزرگ و عملکرد مناسب.",
      rate: 4.1,
      count: 120,
      available: 65,
      brand: "Xiaomi",
      updatedAt: "۳ روز قبل",
      comments: 58,
      image: "/public/phone4.webp",
      isFavorite: false,
    },
    {
      id: 5,
      title: "OnePlus Nord 3",
      price: 300000,
      description: "گوشی میان‌رده با رابط کاربری روان و شارژ سریع.",
      rate: 4.2,
      count: 21,
      available: 38,
      brand: "OnePlus",
      updatedAt: "هفته گذشته",
      comments: 12,
      image: "/public/phone4.webp",
      isFavorite: false,
    },
    {
      id: 6,
      title: "Google Pixel 7",
      price: 420000,
      description: "دوربین ممتاز و تجربه‌ی اندروید خالص.",
      rate: 4.4,
      count: 9,
      available: 120,
      brand: "Google",
      updatedAt: "۲ روز قبل",
      comments: 77,
      image: "/public/phone2.webp",
      isFavorite: true,
    },
    {
      id: 7,
      title: "Google Pixel 7",
      price: 420000,
      description: "دوربین ممتاز و تجربه‌ی اندروید خالص.",
      rate: 4.4,
      count: 9,
      available: 120,
      brand: "Google",
      updatedAt: "۲ روز قبل",
      comments: 77,
      image: "/public/phone1.webp",
      isFavorite: false,
    },
    {
      id: 8,
      title: "Google Pixel 7",
      price: 420000,
      description: "دوربین ممتاز و تجربه‌ی اندروید خالص.",
      rate: 4.4,
      count: 9,
      available: 120,
      brand: "Google",
      updatedAt: "۲ روز قبل",
      comments: 77,
      image: "/public/phone4.webp",
      isFavorite: true,
    },
  ]);
  // 3. Use the filter method to select only the favorited products (Week 3 JS)
  const favoriteProducts = products.filter((product) => product.isFavorite);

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
            productName={product.title}
            productImg={product.image}
            productPrice={product.price}
            productIsFavorited={!!product.isFavorite}
          />
        ))}
      </div>
    </div>
  );
};

export default FavoritePage;
