import AdminProductCard from "../components/AdminProductCard";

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
    </div>
  );
};

export default AdminAllProducts;
