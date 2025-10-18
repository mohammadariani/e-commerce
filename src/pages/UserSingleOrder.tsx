import CheckoutDetails from '../components/CheckoutDetails';
import { useEffect, useState } from 'react';
import UserSingleDetailsShop from '../components/UserSingleDetailsShop';
import { getUserSingleOrder } from '../api/requests/orderUser';
import { useParams } from 'react-router-dom';
// import type { OrderProps } from './OrdersTableRow';

interface OrderItem {
  name: string;
  qty: number;
  price: number;
  image: string;
  product: string;
  _id: string;
}

interface User {
  _id: string;
  username: string;
  email: string;
}

interface ShippingAddress {
  address: string;
  city: string;
  postalCode: string;
}

interface Order {
  _id: string;
  orderItems: OrderItem[];
  user: User;
  shippingAddress: ShippingAddress;
  itemsPrice: number;
  taxPrice: number;
  shippingPrice: number;
  totalPrice: number;
  isPaid: boolean;
  isDelivered: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

const UserSingleOrder = () => {
  const { id } = useParams();

  const [singleOrder, setSingleOrder] = useState<Order | null>(null);

  useEffect(() => {
    const fetchSingleOrderMine = async () => {
      try {
        if (!id) {
          console.error('Order ID is undefined');
          return;
        }
        const data = await getUserSingleOrder(id);
        if (data && data._id) {
          setSingleOrder(data);
        } else {
          console.error('Data is not an array:', data);
        }
      } catch (error) {
        console.error('Error fetching orders:', error);
      }
    };
    fetchSingleOrderMine();
  }, [id]);
  if (!singleOrder)
    return <div className="text-center mt-10">در حال بارگذاری...</div>;

  return (
    <div className="flex flex-row gap-20 mr-18 mt-15  ">
      <div className=" w-1/2 h-[20%] border border-[var(--color-gray)] p-8">
        <table className=" w-full text-sm text-gray-700 table-fixed  p-5 ">
          <thead className=" text-[car(--color-black)] dark:text-[var(--color-white)] border-b-1">
            <tr className="  ">
              <th className="px-4 py-2 text-right">عکس</th>
              <th className="px-4 py-2 text-right">نام محصول</th>
              <th className="px-4 py-2 text-center">تعداد</th>
              <th className="px-4 py-2 text-left">قیمت</th>
              <th className="px-4 py-2 text-left">قیمت نهایی</th>
            </tr>
          </thead>
          <tbody>
            {/* FIXME we neew to use the first one and image is not correct */}
            {singleOrder.orderItems.length > 0 && (
              <UserSingleDetailsShop
                key={singleOrder.orderItems[0]._id}
                image={`${import.meta.env.VITE_APP_BASE_URL}/../uploads/${
                  singleOrder.orderItems[0].image
                }`}
                name={singleOrder.orderItems[0].name}
                quantity={singleOrder.orderItems[0].qty}
                price={Number(singleOrder.orderItems[0].price)}
              />
            )}
          </tbody>
        </table>
      </div>
      <CheckoutDetails
        OrderNumber={singleOrder._id}
        name={singleOrder.user.username}
        email={singleOrder.user.email}
        address={`${singleOrder.shippingAddress.city}-${singleOrder.shippingAddress.address}`}
        howToPay={singleOrder.isPaid ? `در انتظار پرداخت` : ` پرداخت آنلاین `}
        price={singleOrder.itemsPrice.toLocaleString()}
        tax={singleOrder.taxPrice.toLocaleString()}
        m={singleOrder.shippingPrice.toLocaleString()}
        finalPrice={singleOrder.totalPrice.toLocaleString()}
      />
    </div>
  );
};

export default UserSingleOrder;
