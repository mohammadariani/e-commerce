interface Details {
  OrderNumber: string;
  name: string;
  email: string;
  address: string;
  howToPay: string;
  price: string;
  tax: string;
  m: string;
  finalPrice: string;
}
const CheckoutDetails = ({
  OrderNumber,
  name,
  email,
  address,
  howToPay,
  price,
  tax,
  m,
  finalPrice,
}: Details) => {
  return (
    <div className="w-[25%] flex flex-col gap-6">
      <div className="flex flex-col gap-6">
        <h2 className="font-medium text-xl text-[var(--color-black)] dark:text-[var(--color-white)]">آدرس دریافت</h2>
        <div className="flex flex-col gap-4">
          <p className="text-[var(--button-primary)] font-bold text-sm">
            شماره سفارش :
            <span className="dark:text-[var(--color-white)] text-[var(--color-black)]"> {OrderNumber}</span>
          </p>
          <p className="text-[var(--button-primary)] font-bold text-sm">
            نام : <span className="dark:text-[var(--color-white)] text-[var(--color-black)]">{name}</span>
          </p>
          <p className="text-[var(--button-primary)] font-bold text-sm">
            ایمیل : <span className="dark:text-[var(--color-white)] text-[var(--color-black)]">{email}</span>
          </p>
          <p className="text-[var(--button-primary)] font-bold text-sm">
            آدرس : <span className="dark:text-[var(--color-white)] text-[var(--color-black)]">{address}</span>
          </p>
          <p className="text-[var(--button-primary)] font-bold text-sm">
            روش پرداخت :
            <span className="dark:text-[var(--color-white)] text-[var(--color-black)]"> {howToPay}</span>
          </p>
        </div>
      </div>
      <div className="w-full dark:bg-[var(--color-bg-dark-primary)] bg-[var(--color-gray)] py-2 px-2 rounded-md border dark:border-[var(--color-gray-card)] ">
        <p className="text-[var(--color-black)] dark:text-[var(--color-white)]">Status</p>
      </div>
      {/* 3 */}

      <div className="flex flex-col  gap-3">
        <h3 className="mb-4 text-[var(--color-black)] dark:text-[var(--color-white)] text-xl">خلاصه خرید</h3>
        <div className="flex justify-between">
          <p className="text-[var(--color-gray-secondary)]">قیمت محصولات :</p>
          <span className="text-[var(--color-black)] dark:text-[var(--color-white)]">{price} تومان</span>
        </div>
        <div className="flex justify-between">
          <p className="text-[var(--color-gray-secondary)]">هزینه ارسال :</p>
          <span className="text-[var(--color-black)] dark:text-[var(--color-white)]">{tax} تومان </span>
        </div>
        <div className="flex justify-between">
          <p className="text-[var(--color-gray-secondary)]">مالیات :</p>
          <span className="text-[var(--color-black)] dark:text-[var(--color-white)]">{m} تومان</span>
        </div>
        <div className="flex justify-between">
          <p className="text-[var(--color-gray-secondary)]">مبلغ نهایی :</p>
          <span className="text-[var(--color-black)] dark:text-[var(--color-white)]">{finalPrice} تومان</span>
        </div>
      </div>
      {/* 4 */}
      <button className="bg-[var(--button-primary)] rounded-full py-2 px-8">
        پرداخت
      </button>
    </div>
  );
};

export default CheckoutDetails;
