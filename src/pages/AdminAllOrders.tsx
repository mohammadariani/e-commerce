import AdminOrdersTableRow from "../components/AdminOrdersTableRow";
import toast from "react-hot-toast";
import { getAllOrders } from "../api/requests/adminOrders";
import { useEffect, useState } from "react";

interface OrderItem {
  name: string;
  image: string;
  qty: number;
  price: number;
  product: string;
  _id: string;
}

interface User {
  _id: string;
  username: string;
}

interface Order {
  _id: string;
  orderItems: OrderItem[];
  user: User | null;
  totalPrice: number;
  isPaid: boolean;
  isDelivered: boolean;
  createdAt: string;
}

interface TableOrder {
  id: string;
  image: string;
  name: string;
  date: string;
  user: string;
  price: number;
  paymentStatus: string;
  shippingStatus: string;
}

export default function AdminAllOrders() {
  const [tableData, setTableData] = useState<TableOrder[]>([]);

  useEffect(() => {
    const fetchAllOrders = async () => {
      try {
        const adminOrders: Order[] = await getAllOrders();
        const allOrders: TableOrder[] = adminOrders.map((order) => ({
          id: order._id,
          image: order.orderItems[0]?.image || "",
          name: order.orderItems[0]?.name || "محصول نامشخص",
          date: new Date(order.createdAt).toLocaleDateString("fa-IR"),
          user: order.user?.username || "کاربر ناشناس",
          price: order.totalPrice,
          paymentStatus: order.isPaid ? "پرداخت شده" : "پرداخت نشده",
          shippingStatus: order.isDelivered ? "ارسال شده" : "در حال ارسال",
        }));
        setTableData(allOrders);
      } catch (error) {
        console.error("Error fetching orders:", error);
        toast.error("خطا در بارگذاری سفارشات ⚠️");
      }
    };
    fetchAllOrders();
  }, []);

  return (
    <div
      className="min-h-screen p-8"
      style={{
        backgroundColor: "var(--color-bg-page)",
        color: "var(--color-text-main)",
      }}
    >
      <div className="w-full max-w-6xl mx-auto">
        <div
          className="overflow-x-auto rounded-lg shadow-xl"
          style={{ backgroundColor: "var(--color-table-bg)" }}
        >
          <table className="w-full text-center border-collapse">
            <thead>
              <tr className="text-sm border-[var(--color-table-border)]">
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
                  کاربر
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
              {tableData.map((order) => (
                <AdminOrdersTableRow key={order.id} order={order} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
