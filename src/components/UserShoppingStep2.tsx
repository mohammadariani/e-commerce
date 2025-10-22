import ShoppingProgressTableRow from "./ShoppingProgressTableRow";
import Button from "./UI/Button";
import iphoneImage from "../assets/images/iphone.svg";
import ipadImage from "../assets/images/ipad.svg";
import imacImage from "../assets/images/imac.svg";
import { useNavigate } from "react-router-dom";
import { useCartContext } from "../context/useCartContext";
import toast from "react-hot-toast";
import { makeOrder } from "../api/requests/orderUser";
const UserShoppingStep2 = ({ address, city, postcode }) => {
  const navigate = useNavigate();

  const { cart, checkoutInfo, clearCart } = useCartContext();

  const shippingCost: number = 10000;

  const handleCompleteOrder = async () => {
    const orderItems = cart.map((item) => ({
      _id: item._id,
      name: item.name,
      qty: Number(item.quantity),
    }));

    const orderData = {
      orderItems,
      paymentMethod: "Cash",
      shippingAddress: {
        address,
        city,
        postalCode: postcode,
      },
    };

    try {
      const response = await makeOrder(orderData);
      toast.success("سفارش با موفقیت ثبت شد!");
      clearCart();
      navigate("/user/my-orders");
    } catch (error) {
      console.error("❌ Error making order:", error);
      toast.error("مشکلی در ثبت سفارش پیش آمد!");
    }
  };

  return (
    <div className="flex flex-col  items-center gap-3 text-black dark:text-white">
      <div className="flex justify-center items-center gap-4 mt-[60px]">
        <div className="flex flex-col gap-3 items-center">
          <div className="text-[16px] text-green-500">خلاصه خرید</div>
          <div>✅</div>
        </div>
        <div className="h-0.5 w-[160px] bg-green-500"> </div>
        <div className="flex flex-col gap-3">
          <div className="text-[16px] text-green-500">آدرس</div>
          <div>✅</div>
        </div>
        <div className="h-0.5 w-[160px] bg-green-500"> </div>
        <div className="flex flex-col gap-3">
          <div className="text-[16px] text-green-500">ورود</div>
          <div>✅</div>
        </div>
      </div>

      <div className="flex justify-between w-[1536px] items-center my-[50px]">
        <table className=" w-full text-sm text-gray-700 table-fixed">
          <thead className="w-full text-gray-900">
            <tr className="  w-full">
              <th className="px-4 py-2 text-right">عکس</th>
              <th className="px-4 py-2 text-right">نام محصول</th>
              <th className="px-4 py-2 text-center">تعداد</th>
              <th className="px-4 py-2 text-left">قیمت</th>
              <th className="px-4 py-2 text-left">قیمت نهایی</th>
            </tr>
          </thead>
          <tbody>
            <ShoppingProgressTableRow
              image={iphoneImage}
              name="Apple iPhone 14 Pro"
              quantity={1}
              price={999.0}
            />
            <ShoppingProgressTableRow
              image={imacImage}
              name="Apple iPhone 14 Pro"
              quantity={2}
              price={999.0}
            />
            <ShoppingProgressTableRow
              image={ipadImage}
              name="Apple iPhone 14 Pro"
              quantity={2}
              price={999.0}
            />
          </tbody>
        </table>
      </div>

      <div className="flex flex-col w-[1536px] gap-4 ">
        <div>خلاصه خرید</div>
        <div className="flex bg-[#E6E8EB]  rounded-[8px] justify-between p-[20px] dark:bg-[#151515]">
          <div className="flex flex-col gap-3">
            <div>روش پرداخت</div>
            <p>روش: درگاه پرداخت پاسارگاد</p>
          </div>
          <div className="flex flex-col gap-3">
            <h2>آدرس دریافت</h2>
            <p>آدرس: تهران خ آزادی نبش کوچه قنبری پلاک 192</p>
          </div>
          <div className="flex  w-[20%]  flex-col gap-1.5">
            <div className="flex justify-between ">
              <div>قیمت محصولات:</div>
              <div>۱۰۰۰۰۰ تومان</div>
            </div>

            <div className="flex justify-between">
              <div>هزینه ارسال:</div>
              <div>۱۰۰۰۰ تومان</div>
            </div>

            <div className="flex justify-between">
              <div>مالیات:</div>
              <div>۱۰۰۰۰۰ تومان</div>
            </div>

            <div className="flex justify-between font-bold">
              <div>مبلغ نهایی:</div>
              <div>۱۰۰۰۰۰ تومان</div>
            </div>
          </div>
        </div>
        <Button
          className="rounded-2xl h-[48px] bg-pink-500 text-white cursor-pointer hover:bg-pink-600"
          type="button"
          onClick={() => handleCompleteOrder()}
        >
          ثبت سفارش
        </Button>
      </div>
    </div>
  );
};
export default UserShoppingStep2;
