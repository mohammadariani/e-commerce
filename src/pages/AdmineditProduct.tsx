import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { type ChangeEvent } from 'react';
import { useForm, type FieldErrors } from 'react-hook-form';
import api from '../api/axios';
import getSingleProducts from '../api/requests/singleProduct';

type FormData = {
  name: string;
  price: string;
  brand: string;
  descreption: string;
  quantity: string;
  balance: string;
  image?: string;
};

const AdminEditProduct = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState<FormData | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>();
  <div className="flex flex-col gap-2">
    <label className="text-black dark:text-white">نام</label>
    <input
      {...register('name', { required: 'نام محصول را وارد کنید' })}
      placeholder="نام محصول را وارد کنید"
      className="p-2 w-full h-10 rounded-[8px] focus:outline-none focus:ring-3 focus:ring-[var(--color-pink-primary)] dark:border-1 dark:border-[var(--color-gray-card)] text-[var(--color-black)] border-1 border-[var(--color-gray-secondary)] dark:text-[var(--color-white)] dark:bg-[var(--color-gray-textArea)]"
      type="text"
    />
    {errors.name && (
      <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
    )}
  </div>;

  useEffect(() => {
    const fetchProduct = async () => {
      if (!productId) {
        toast.error('آیدی محصول نامعتبر است');
        return;
      }
      try {
        const data = await getSingleProducts(productId);
        if (data._id !== productId) {
          throw new Error('آیدی محصول مطابقت ندارد');
        }
        const productData = {
          name: data.name || '',
          price: data.price || '',
          brand: data.brand || '',
          descreption: data.descreption || data.description || '',
          quantity: data.countToBuy || '0',
          balance: data.stock || '0',
          image: data.image || '',
        };
        setProduct(productData);
        reset(productData);
      } catch (error) {
        console.error('Error fetching product:', error);
        toast.error('خطا در بارگذاری محصول');
      }
    };
    fetchProduct();
  }, [productId, reset]);

  const onSubmit = async (data: FormData) => {
    try {
      const response = await api.put(`/products/${productId}`, {
        ...data,
        image: imagePreview || product?.image || '',
      });
      if (response.status === 200) {
        toast.success('ادیت با موفقیت انجام شد 🎉');
      } else {
        console.error('خطا در به‌روزرسانی محصول:', errors);
        toast.error('خطا در به‌روزرسانی محصول');
      }
    } catch (error) {
      console.error('خطا در ارتباط با سرور:', error);
      toast.error('خطا در ارتباط با سرور');
    }
  };

  const onError = (errors: FieldErrors<FormData>) => {
    const errorMessages = Object.values(errors);
    console.log(errorMessages);
    errorMessages.forEach((error) => {
      toast.error(error.message);
    });
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/products/${productId}`);
      toast.success('محصول با موفقیت حذف شد 🎉');
    } catch (error) {
      toast.error('خطا در حذف محصول');
    }
  };

  return (
    <form
      className="flex flex-col items-center justify-center py-12"
      onSubmit={handleSubmit(onSubmit, onError)}
    >
      <div className="flex flex-col w-[50%] justify-center gap-4">
        {/* <div className="font-semibold text-black dark:text-white">
          محصول {productId}
        </div> */}
        {product && (imagePreview || product.image) ? (
          <div className="flex items-center justify-center">
            <div className="relative">
              {/* <div
                onClick={() => setImagePreview(null)}
                className="bg-red-600 absolute top-2 right-2 flex items-center justify-center w-[28px] h-[28px] cursor-pointer"
              >
                X
              </div> */}
              <img
                className="w-[800px] h-[480px] object-cover rounded-lg"
                src={
                  imagePreview ||
                  product.image ||
                  'https://via.placeholder.com/800x480'
                }
                alt="Product"
              />
            </div>
          </div>
        ) : (
          <label className="relative flex items-center justify-center border-2 border-dashed w-full border-gray-300 rounded-lg bg-white h-32 cursor-pointer hover:border-gray-400 transition">
            <p className="text-gray-500 pointer-events-none">آپلود عکس</p>
            <input
              type="file"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer focus:outline-none focus:ring-3 focus:ring-[var(--color-pink-primary)]"
              accept="image/*"
              onChange={handleImageChange}
            />
          </label>
        )}

        <div className="flex flex-col gap-2">
          <label className="text-black dark:text-white">نام</label>
          <input
            {...register('name', { required: 'نام محصول را وارد کنید' })}
            placeholder="نام محصول را وارد کنید"
            className="p-2 w-full h-10 rounded-[8px] focus:outline-none focus:ring-3 focus:ring-[var(--color-pink-primary)] dark:border-1 dark:border-[var(--color-gray-card)] text-[var(--color-black)] border-1 border-[var(--color-gray-secondary)] dark:text-[var(--color-white)] dark:bg-[var(--color-gray-textArea)]"
            type="text"
          />
        </div>
        <div className="flex gap-7 w-full">
          <div className="flex flex-col w-full gap-3">
            <label className="text-black dark:text-white">قیمت</label>
            <input
              {...register('price', { required: 'قیمت را وارد کنید' })}
              className="p-2 w-full h-10 rounded-[8px] focus:outline-none focus:ring-3 focus:ring-[var(--color-pink-primary)] dark:border-1 dark:border-[var(--color-gray-card)] text-[var(--color-black)] border-1 border-[var(--color-gray-secondary)] dark:text-[var(--color-white)] dark:bg-[var(--color-gray-textArea)]"
              placeholder="قیمت محصول را وارد کنید"
              type="text"
            />
          </div>
          <div className="flex flex-col w-full gap-3">
            <label className="text-black dark:text-white">برند</label>
            <input
              {...register('brand', { required: 'برند را وارد کنید' })}
              className="p-2 w-full h-10 rounded-[8px] focus:outline-none focus:ring-3 focus:ring-[var(--color-pink-primary)] dark:border-1 dark:border-[var(--color-gray-card)] text-[var(--color-black)] border-1 border-[var(--color-gray-secondary)] dark:text-[var(--color-white)] dark:bg-[var(--color-gray-textArea)]"
              placeholder="برند محصول را وارد کنید"
              type="text"
            />
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <label className="text-black dark:text-white">توضیحات</label>
          <textarea
            {...register('descreption', {
              required: 'توضیحات محصول را وارد کنید',
            })}
            className="h-[143px]  rounded-[8px] p-2 focus:outline-none focus:ring-3 focus:ring-[var(--color-pink-primary)] dark:border-1 dark:border-[var(--color-gray-card)] text-[var(--color-black)] border-1 border-[var(--color-gray-secondary)] dark:text-[var(--color-white)] dark:bg-[var(--color-gray-textArea)]"
            placeholder="توضیحات محصول را وارد کنید"
          />
        </div>
        <div className="flex w-full gap-3">
          <div className="flex flex-col w-full gap-3">
            <label className="text-black dark:text-white ">
              تعداد قابل خرید
            </label>
            <input
              {...register('quantity', {
                required: 'تعداد قابل خرید را وارد کنید',
              })}
              className="p-2 w-full h-10 rounded-[8px] focus:outline-none focus:ring-3 focus:ring-[var(--color-pink-primary)] dark:border-1 dark:border-[var(--color-gray-card)] text-[var(--color-black)] border-1 border-[var(--color-gray-secondary)] dark:text-[var(--color-white)] dark:bg-[var(--color-gray-textArea)]"
              type="number"
              placeholder="تعداد خرید را وارد کنید"
            />
          </div>
          <div className="flex flex-col w-full gap-3">
            <label className="text-black dark:text-white">موجودی</label>
            <input
              {...register('balance', { required: 'موجودی را انتخاب کنید' })}
              className="p-2 w-full h-10 rounded-[8px] focus:outline-none focus:ring-3 focus:ring-[var(--color-pink-primary)] dark:border-1 dark:border-[var(--color-gray-card)] text-[var(--color-black)] border-1 border-[var(--color-gray-secondary)] dark:text-[var(--color-white)] dark:bg-[var(--color-gray-textArea)]"
              type="number"
              placeholder="موجودی"
            />
          </div>
        </div>
        <div className="flex gap-5">
          <button
            type="submit"
            className="bg-[var(--color-success-button)] hover:bg-[var(--color-success-button-hover)] hover:cursor-pointer rounded-[8px] p-2 text-white"
          >
            بروز رسانی محصول
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="bg-[var(--color-isDelivered-status)] hover:bg-[var(--button-primary)] hover:cursor-pointer rounded-[8px] p-2 text-white"
          >
            حذف محصول
          </button>
        </div>
      </div>
    </form>
  );
};

export default AdminEditProduct;
