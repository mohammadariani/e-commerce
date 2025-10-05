// import ProductsPageProductCard from "../components/ProductsPageProductCard";
import FilterUserShop from "../components/FilterUserShop";

// const UserShopPage = () => {
//   return <div className="flex flex-row justify-between text-white mr-[10%] w-[70%]">
//     {/* filter */}
//     <FilterUserShop/>
//     {/* <p>card</p> */}
//     <ProductsPageProductCard/>
    
//   </div>;
// };

// export default UserShopPage;


// import FilterUserShop from "../components/FilterProduct";
import ProductsPageProductCard from "../components/ProductsPageProductCard";

export default function AllProducts() {
  const products = [
    {
      id: 1,
      image:
        "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-14-pro-finish-select-202209-6-1inch-spaceblack_AV1_GEO_EMEA?wid=940&hei=1112&fmt=png-alpha&.v=1660744504195",
      title: "Apple iPhone 14 Pro",
      brand: "Apple",
      price: "۱۰,۰۰۰",
      description:
        "آیفون 14 پرو دارای صفحه‌نمایش 6.1 اینچی Super Retina XDR است که تجربه بصری فوق‌العاده‌ای را ارائه می‌دهد.",
    },
    {
      id: 2,
      image:
        "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-14-pro-finish-select-202209-6-1inch-spaceblack_AV1_GEO_EMEA?wid=940&hei=1112&fmt=png-alpha&.v=1660744504195",
      title: "Apple iPhone 14 Pro",
      brand: "Apple",
      price: "۱۰,۰۰۰",
      description:
        "آیفون 14 پرو با طراحی زیبا و عملکرد قدرتمند برای کاربرانی که بهترین را می‌خواهند.",
    },
    {
      id: 3,
      image:
        "https://cdn.dxomark.com/wp-content/uploads/medias/post-139880/Apple-iPhone-14-Pro-featured-image-packshot-review.jpg",
      title: "Apple iPhone 14 Pro",
      brand: "Apple",
      price: "۱۰,۰۰۰",
      description:
        "این مدل جدید از آیفون با قابلیت‌های پیشرفته‌ی دوربین و پردازنده سریع‌تر ارائه می‌شود.",
    },
    {
      id: 4,
      image:
        "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-14-pro-finish-select-202209-6-1inch-spaceblack_AV1_GEO_EMEA?wid=940&hei=1112&fmt=png-alpha&.v=1660744504195",
      title: "Apple iPhone 14 Pro",
      brand: "Apple",
      price: "۱۰,۰۰۰",
      description:
        "صفحه‌نمایش فوق روشن و کیفیت ساخت بالای آیفون 14 پرو آن را در صدر بازار قرار داده است.",
    },
    {
      id: 5,
      image:
        "https://cdn.dxomark.com/wp-content/uploads/medias/post-139880/Apple-iPhone-14-Pro-featured-image-packshot-review.jpg",
      title: "Apple iPhone 14 Pro",
      brand: "Apple",
      price: "۱۰,۰۰۰",
      description:
        "این گوشی با دوربین فوق‌العاده و سیستم‌عامل iOS تجربه‌ای روان و لذت‌بخش فراهم می‌کند.",
    },
    {
      id: 6,
      image:
        "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-14-pro-finish-select-202209-6-1inch-spaceblack_AV1_GEO_EMEA?wid=940&hei=1112&fmt=png-alpha&.v=1660744504195",
      title: "Apple iPhone 14 Pro",
      brand: "Apple",
      price: "۱۰,۰۰۰",
      description:
        "یکی از بهترین گوشی‌های سال با کیفیت ساخت بی‌نظیر و امکانات فوق‌العاده.",
    },
  ];

  return (
    <div className="h-screen flex justify-center">
      <FilterUserShop />
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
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
    </div>
  );
}