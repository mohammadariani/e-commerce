/////create by mohammad ariani asl///
import { useEffect, useState } from 'react';
import OrdersTableRow from './OrdersTableRow';
import { getOrderUserAllMine } from '../api/requests/orderUser';

// const orders = [
//   {
//     id: 1,
//     image: '/phone1.webp',
//     name: 'Apple iPhone 14 Pro',
//     date: '۱۴۰۴/۰۴/۳۱',
//     price: '999.00',
//     paymentStatus: 'پرداخت شده',
//     shippingStatus: 'در حال ارسال',
//   },
//   {
//     id: 2,
//     image: '/phone2.webp',
//     name: 'Apple MacBook Air M2',
//     date: '۱۴۰۴/۰۴/۳۱',
//     price: '999.00',
//     paymentStatus: 'پرداخت نشده',
//     shippingStatus: 'ارسال شده',
//   },
//   {
//     id: 3,
//     image: '/phone4.webp',
//     name: 'Apple iPad Pro 12.9-inch',
//     date: '۱۴۰۴/۰۴/۳۱',
//     price: '999.00',
//     paymentStatus: 'پرداخت نشده',
//     shippingStatus: 'ارسال نشده',
//   },
// ];
// FIXME  logic here
// api call -
// hover جزئیات

export default function UserOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchAllOrderMine = async () => {
      try {
        const data = await getOrderUserAllMine();
        if (Array.isArray(data)) {
          setOrders(data);
        } else {
          console.error('Data is not an array:', data);
        }
      } catch (error) {
        console.error('Error fetching orders:', error);
      }
    };
    fetchAllOrderMine();
  }, []);

  return (
    <div
      className="min-h-screen p-8"
      style={{
        backgroundColor: 'var(--color-bg-page)',
        color: 'var(--color-text-main)',
      }}
    >
      <div className="w-full max-w-7xl mx-auto mt-10">
        <div
          className="overflow-x-auto rounded-lg shadow-xl"
          style={{ backgroundColor: 'var(--color-table-bg)' }}
        >
          <table className="w-full text-center border-collapse">
            <thead>
              <tr className="text-sm  border-[var(--color-table-border)]">
                <th className="py-3 px-2 font-medium text-[var(--color-bg-dark)] dark:text-[var(--color-white)]">
                  عکس
                </th>
                {/*  */}
                <th className=" py-3 px-2 font-medium  text-[var(--color-bg-dark)] dark:text-[var(--color-white)] ">
                  نام محصول
                </th>
                {/*  */}
                <th className="py-3 px-2 font-medium  text-[var(--color-bg-dark)] dark:text-[var(--color-white)]">
                  تاریخ
                </th>
                {/*  */}
                <th className="py-3 px-2 font-medium  text-[var(--color-bg-dark)] dark:text-[var(--color-white)]">
                  قیمت نهایی
                </th>
                <th className="py-3 px-2 font-medium  text-[var(--color-bg-dark)] dark:text-[var(--color-white)]">
                  پرداخت
                </th>
                <th className="py-3 px-2 font-medium text-[var(--color-bg-dark)] dark:text-[var(--color-white)]">
                  ارسال
                </th>
                <th className="py-3 px-2 font-medium text-[var(--color-bg-dark)] dark:text-[var(--color-white)]">
                  عملیات
                </th>
              </tr>
            </thead>

            <tbody>
              {orders.length > 0 ? (
                orders.map((order: any) => (
                  <OrdersTableRow
                    key={order._id}
                    order={order}
                  />
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="py-6 text-gray-500"
                  >
                    هیچ سفارشی یافت نشد
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
