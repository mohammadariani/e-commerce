/////create by mohammad ariani asl///
import OrdersTableRow from "./OrdersTableRow";

const orders = [
  {
    id: 1,
    image: "/phone1.webp",
    name: "Apple iPhone 14 Pro",
    date: "۱۴۰۴/۰۴/۳۱",
    price: "999.00",
    paymentStatus: "پرداخت شده",
    shippingStatus: "در حال ارسال",
  },
  {
    id: 2,
    image: "/phone2.webp",
    name: "Apple MacBook Air M2",
    date: "۱۴۰۴/۰۴/۳۱",
    price: "999.00",
    paymentStatus: "پرداخت نشده",
    shippingStatus: "ارسال شده",
  },
  {
    id: 3,
    image: "/phone4.webp",
    name: "Apple iPad Pro 12.9-inch",
    date: "۱۴۰۴/۰۴/۳۱",
    price: "999.00",
    paymentStatus: "پرداخت نشده",
    shippingStatus: "ارسال نشده",
  },
];

export default function UserOrders() {
  return (
    <div
      className="min-h-screen p-8"
      style={{
        backgroundColor: "var(--color-bg-page)",
        color: "var(--color-text-main)",
      }}
    >
      <div className="w-full max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-right">سفارشات من</h2>

        <div
          className="overflow-x-auto rounded-lg shadow-xl"
          style={{ backgroundColor: "var(--color-table-bg)" }}
        >
          <table className="w-full text-center border-collapse">
            <thead>
              <tr className="text-sm border-b border-[var(--color-table-border)]">
                <th className="py-3 px-2 font-medium text-[var(--color-text-main)]">
                  عکس
                </th>
                <th className="py-3 px-2 font-medium text-right text-[var(--color-text-main)]">
                  نام محصول
                </th>
                <th className="py-3 px-2 font-medium text-[var(--color-text-main)]">
                  تاریخ
                </th>
                <th className="py-3 px-2 font-medium text-[var(--color-text-main)]">
                  قیمت نهایی
                </th>
                <th className="py-3 px-2 font-medium text-[var(--color-text-main)]">
                  پرداخت
                </th>
                <th className="py-3 px-2 font-medium text-[var(--color-text-main)]">
                  ارسال
                </th>
                <th className="py-3 px-2 font-medium text-[var(--color-text-main)]">
                  عملیات
                </th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <OrdersTableRow key={order.id} order={order} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
