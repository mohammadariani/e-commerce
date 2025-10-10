import { TbBrandCodesandbox } from 'react-icons/tb';
import RatingDisplay from './UI/RatingPrecision';
import SelectOptionMenu from './UI/SelectOptionMenu';
import type { Product } from './productData';

interface HomePageUserGridProps {
  productData: Product[];
  selectedProductId?: number | null;
}

const ProductpageItem = ({
  productData,
  selectedProductId = 1,
}: HomePageUserGridProps) => {
  const selectedProductsArray = productData.filter(
    (product) => product.id === selectedProductId
  );

  const selectedProduct = selectedProductsArray[0];

  if (!selectedProduct) {
    return (
      // image
      <div className="px-8 pt-0 ">
        <p className="text-gray-500">
          لطفا یک محصول را انتخاب کنید یا ID آن نامعتبر است.
        </p>
      </div>
    );
  }

  //  Display the details of the selected product
  // FIXME اینجا باید تابع کلیک روی دکمه اد تو کارت رو تعریف کنم
  // const handleAddtoCard = () => {};
  return (
    <section className="mx-auto  px-4 bg-[var(--color-gray-lite)] dark:bg-[var(--color-bg-dark)] ">
      <div className="flex flex-row justify-center items-center  bg-[var(--color-gray-lite)] dark:bg-[var(--color-bg-dark)] rounded-lg overflow-hidden p-4">
        <section className="w-xl bg-[var(--color-gray-lite)] dark:bg-[(var(--color-bg-dark))] flex justify-center items-center">
          {/* image swiper slider point */}
          <img
            src={selectedProduct.sourceImage}
            alt={selectedProduct.productName}
            // REVIEW fix img position
            className="w-[750px] h-[750px] mx-auto"
          />
        </section>
        {/*  DONE  عناوین اولی دیتیل  */}
        <section className=" w-[750px] h-[750px] text-right text-sm gap-18.75 flex flex-col mr-24 bg-[var(--color-gray-lite)] text-[var(--color-black)] dark:bg-[var(--color-bg-dark)] dark:text-[var(--color-white)]">
          <h3 className="text-base font-bold ">
            {selectedProduct.productName}
          </h3>
          <p>{selectedProduct.description}</p>
          <p className="text-sm font-semibold">
            {selectedProduct.price.toLocaleString()} تومان
          </p>
          {/* DONE دیتیل  */}
          <div className="grid grid-cols-2 gap-x-2 gap-y-8 text-xs ">
            <div className="flex flex-row gap-2 items-center">
              <svg
                className="w-4 h-4 dark:fill-[var(--color-white)] fill-[var(--color-bg-dark)]"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 576 512"
              >
                <path d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z" />
              </svg>
              <p>
                امتیاز: {Math.round((selectedProduct.rating ?? 0) * 100) / 100}
              </p>
            </div>
            <div className="flex flex-row gap-2 items-center">
              {/*  brand svg here */}
              <TbBrandCodesandbox />
              <span>برند: </span>
              <span>{selectedProduct.brand}</span>
            </div>
            <div className="flex flex-row items-center gap-2">
              <svg
                className="w-4 h-4 dark:fill-[var(--color-white)] fill-[var(--color-bg-dark)]"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 576 512"
              >
                <path d="M0 24C0 10.7 10.7 0 24 0L69.5 0c22 0 41.5 12.8 50.6 32l411 0c26.3 0 45.5 25 38.6 50.4l-41 152.3c-8.5 31.4-37 53.3-69.5 53.3l-288.5 0 5.4 28.5c2.2 11.3 12.1 19.5 23.6 19.5L488 336c13.3 0 24 10.7 24 24s-10.7 24-24 24l-288.3 0c-34.6 0-64.3-24.6-70.7-58.5L77.4 54.5c-.7-3.8-4-6.5-7.9-6.5L24 48C10.7 48 0 37.3 0 24zM128 464a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zm336-48a48 48 0 1 1 0 96 48 48 0 1 1 0-96z" />
              </svg>
              <p>تعداد: {selectedProduct.quantity}</p>
            </div>
            {/* زمان بروزرسانی  */}
            <div className="flex flex-row gap-2">
              <svg
                className="w-4 h-4 dark:fill-[var(--color-white)] fill-[var(--color-bg-dark)]"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 512 512"
              >
                <path d="M256 0a256 256 0 1 1 0 512A256 256 0 1 1 256 0zM232 120l0 136c0 8 4 15.5 10.7 20l96 64c11 7.4 25.9 4.4 33.3-6.7s4.4-25.9-6.7-33.3L280 243.2 280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24z" />
              </svg>

              <p>زمان به روز رسانی: {selectedProduct.updatedAt}</p>
            </div>
            <div className="flex flex-row gap-2">
              <svg
                className="w-4 h-4 dark:fill-[var(--color-white)] fill-[(var(--color-bg-dark)]"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 640 512"
              >
                <path d="M32 0C14.3 0 0 14.3 0 32S14.3 64 32 64l16 0c8.8 0 16 7.2 16 16l0 288c0 44.2 35.8 80 80 80l18.7 0c-1.8 5-2.7 10.4-2.7 16c0 26.5 21.5 48 48 48s48-21.5 48-48c0-5.6-1-11-2.7-16l197.5 0c-1.8 5-2.7 10.4-2.7 16c0 26.5 21.5 48 48 48s48-21.5 48-48c0-5.6-1-11-2.7-16l66.7 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-464 0c-8.8 0-16-7.2-16-16l0-288C128 35.8 92.2 0 48 0L32 0zM192 80l0 192c0 26.5 21.5 48 48 48l320 0c26.5 0 48-21.5 48-48l0-192c0-26.5-21.5-48-48-48l-96 0 0 144c0 5.9-3.2 11.3-8.5 14.1s-11.5 2.5-16.4-.8L400 163.2l-39.1 26.1c-4.9 3.3-11.2 3.6-16.4 .8s-8.5-8.2-8.5-14.1l0-144-96 0c-26.5 0-48 21.5-48 48z" />
              </svg>

              <p>موجودی: {selectedProduct.stock}</p>
            </div>

            <div className="flex flex-row gap-2">
              <svg
                className="w-4 h-4 dark:fill-[var(--color-white)] fill-[var(--color-bg-dark)]"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 576 512"
              >
                <path d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z" />
              </svg>
              <span>نظرات: {selectedProduct.commentsCount}</span>
            </div>
          </div>
          {/*  RatingDisplay & option menu */}
          <div className="flex flex-row gap-41">
            <div>
              <span className="flex flex-row items-center gap-2">
                <span>{selectedProduct.commentsCount} نظر : </span>
                <span>
                  <RatingDisplay productData={productData} />
                </span>
              </span>
            </div>
            {/*  select option menu here*/}
            <div>
              <SelectOptionMenu />
            </div>
          </div>
          {/* TODO button افزودن به سبد خرید */}
          {/* FIXME بعد که فانکشن هندل کلیکش ساخته شه پاسش بدم به onclick دکمه  */}
          <div>
            {/* <Button
              // onClick={addToCart}
              className="absolute top-0 right-0 bg-blue-500 text-white px-4 py-2 rounded"
            >
              افزودن به سبد خرید
            </Button> */}
            {/* REFACTOR باید از کلاس باتن استفاده کنم  */}
            <button className="bg-[var(--button-primary)] text-[(var(--color-white)]  dark:text-[(var(--color-white)] rounded-[1rem] px-[1.5rem] py-[0.1rem] text-[1rem] hover:bg-[var(--color-pink-secondry)] hover:cursor-pointer">
              افزودن به سبد خرید
            </button>
          </div>
        </section>
      </div>
    </section>
  );
};

export default ProductpageItem;
