import CheckoutDetails from '../components/CheckoutDetails';
import { useEffect, useState } from 'react';
import UserSingleDetailsShop from '../components/UserSingleDetailsShop';
import { getUserSingleOrder } from '../api/requests/orderUser';
import { useParams } from 'react-router-dom';

const UserSingleOrder = () => {
  const { id } = useParams();

  const [singleOrder, setSingleOrder] = useState<any | null>(null);

  useEffect(() => {
    const fetchSingleOrderMine = async () => {
      try {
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
    return <p className="p-10 text-gray-500">در حال بارگذاری سفارش...</p>;
  return (
    <div className="flex flex-row gap-20 mr-18 mt-15  ">
      <div className=" w-1/2 h-[20%] border border-[var(--color-gray)] p-8">
        <table className=" w-full text-sm text-gray-700 table-fixed  p-5 ">
          <thead className=" text-gray-900 dark:text-[var(--color-white)] border-b-1">
            <tr className="  ">
              <th className="px-4 py-2 text-right">عکس</th>
              <th className="px-4 py-2 text-right">نام محصول</th>
              <th className="px-4 py-2 text-center">تعداد</th>
              <th className="px-4 py-2 text-left">قیمت</th>
              <th className="px-4 py-2 text-left">قیمت نهایی</th>
            </tr>
          </thead>
          <tbody>
            {singleOrder.orderItems.map((item) => (
              <UserSingleDetailsShop
                key={item._id}
                item={item}
              />
            ))}
          </tbody>
        </table>
      </div>
      <CheckoutDetails
        OrderNumber={singleOrder._id}
        name={singleOrder.user.username}
        email={singleOrder.user.email}
        address={`${singleOrder.shippingAddress.city} - ${singleOrder.shippingAddress.address}`}
        howToPay={singleOrder.isPaid ? 'پرداخت آنلاین' : 'در انتظار پرداخت'}
        price={singleOrder.itemsPrice.toLocaleString()}
        tax={singleOrder.taxPrice.toLocaleString()}
        m={singleOrder.shippingPrice.toLocaleString()}
        finalPrice={singleOrder.totalPrice.toLocaleString()}
      />
    </div>
  );
};

export default UserSingleOrder;

// function useEffect(arg0: () => void, arg1: never[]) {
//   throw new Error('Function not implemented.');
// }
