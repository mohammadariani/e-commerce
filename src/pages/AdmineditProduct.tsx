import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { type ChangeEvent } from 'react';
import { useForm, type FieldErrors } from 'react-hook-form';
import api from '../api/axios';
import getSingleProducts from '../api/requests/singleProduct';

type FormData = {
  name: string;
  price: string;
  brand: string;
  description: string;
  quantity: string;
  balance: string;
  image?: string;
};

const AdminEditProduct = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<FormData | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>();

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
          price: data.price?.toString() || '0',
          brand: data.brand || '',
          description: data.description || '',
          quantity: data.countToBuy?.toString() || '0',
          balance: data.stock?.toString() || '0',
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

  // FIXME
  const onSubmit = async (data: FormData) => {
    try {
      const payload = {
        name: data.name,
        price: Number(data.price),
        brand: data.brand,
        description: data.description,
        countToBuy: Number(data.quantity),
        stock: Number(data.balance),
        image: imagePreview || product?.image || '',
      };
      console.log('Sending payload:', payload);
      const response = await api.put(`/products/${productId}`, payload);
      console.log('API Response:', response.data);
      if (response.status === 200) {
        toast.success('ادیت با موفقیت انجام شد 🎉');
        reset({
          ...data,
          price: data.price,
          quantity: data.quantity,
          balance: data.balance,
        });
      } else {
        toast.error(`خطا در به‌روزرسانی محصول: ${response.status}`);
      }
    } catch (error: any) {
      console.error('خطا در ارتباط با سرور:', error.message || error);
      toast.error(`خطا در ارتباط با سرور: ${error.message || 'ناشناخته'}`);
    }
  };

  const onError = (errors: FieldErrors<FormData>) => {
    Object.values(errors)
      .filter((error) => error.message)
      .forEach((error) => {
        if (error.message) {
          toast.error(error.message);
        }
      });
  };

  const handleImageChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const handleDelete = async () => {
    try {
      await api.delete(`/products/${productId}`);
      toast.success('محصول با موفقیت حذف شد 🎉');
      setTimeout(() => {
        navigate('/admin/allproduct');
      }, 3000);
    } catch (error) {
      console.error('خطا در حذف محصول:', error);
      toast.error('خطا در حذف محصول');
    }
  };

  return (
    <form
      className="flex flex-col items-center justify-center py-12"
      onSubmit={handleSubmit(onSubmit, onError)}
    >
      <div className="flex flex-col w-[50%] justify-center gap-4">
        <div className="relative flex items-center justify-center border-2 border-dashed w-full border-gray-300 rounded-lg bg-white h-64 cursor-pointer hover:border-gray-400 transition">
          <img
            className="w-[80%] h-[80%] object-contain rounded-lg"
            src={imagePreview || product?.image || 'https://via.placeholder.com/800x480'}
            alt="Product"
          />
          <input
            type="file"
            className="absolute inset-0 w-fit h-fit opacity-0 cursor-pointer focus:outline-none focus:ring-3 focus:ring-[var(--color-pink-primary)]"
            accept="image/*"
            onChange={handleImageChange}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-black dark:text-white">نام</label>
          <input
            {...register('name', { required: 'نام محصول را وارد کنید' })}
            placeholder="نام محصول را وارد کنید"
            className="p-2 w-full h-10 rounded-[8px] focus:outline-none focus:ring-3 focus:ring-[var(--color-pink-primary)] dark:border-1 dark:border-[var(--color-gray-card)] text-[var(--color-black)] border-1 border-[var(--color-gray-secondary)] dark:text-[var(--color-white)] dark:bg-[var(--color-gray-textArea)]"
            type="text"
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
        </div>
        <div className="flex gap-7 w-full">
          <div className="flex flex-col w-full gap-3">
            <label className="text-black dark:text-white">قیمت</label>
            <input
              {...register('price', {
                required: 'قیمت را وارد کنید',
                pattern: {
                  value: /^\d+$/,
                  message: 'قیمت باید عدد باشد',
                },
              })}
              className="p-2 w-full h-10 rounded-[8px] focus:outline-none focus:ring-3 focus:ring-[var(--color-pink-primary)] dark:border-1 dark:border-[var(--color-gray-card)] text-[var(--color-black)] border-1 border-[var(--color-gray-secondary)] dark:text-[var(--color-white)] dark:bg-[var(--color-gray-textArea)]"
              placeholder="قیمت محصول را وارد کنید"
              type="text"
            />
            {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price.message}</p>}
          </div>
          <div className="flex flex-col w-full gap-3">
            <label className="text-black dark:text-white">برند</label>
            <input
              {...register('brand', { required: 'برند را وارد کنید' })}
              className="p-2 w-full h-10 rounded-[8px] focus:outline-none focus:ring-3 focus:ring-[var(--color-pink-primary)] dark:border-1 dark:border-[var(--color-gray-card)] text-[var(--color-black)] border-1 border-[var(--color-gray-secondary)] dark:text-[var(--color-white)] dark:bg-[var(--color-gray-textArea)]"
              placeholder="برند محصول را وارد کنید"
              type="text"
            />
            {errors.brand && <p className="text-red-500 text-sm mt-1">{errors.brand.message}</p>}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <label className="text-black dark:text-white">توضیحات</label>
          <textarea
            {...register('description', {
              required: 'توضیحات محصول را وارد کنید',
            })}
            className="h-[143px] rounded-[8px] p-2 focus:outline-none focus:ring-3 focus:ring-[var(--color-pink-primary)] dark:border-1 dark:border-[var(--color-gray-card)] text-[var(--color-black)] border-1 border-[var(--color-gray-secondary)] dark:text-[var(--color-white)] dark:bg-[var(--color-gray-textArea)]"
            placeholder="توضیحات محصول را وارد کنید"
          />
          {errors.description && (
            <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>
          )}
        </div>
        <div className="flex w-full gap-3">
          <div className="flex flex-col w-full gap-3">
            <label className="text-black dark:text-white">تعداد قابل خرید</label>
            <input
              {...register('quantity', {
                required: 'تعداد قابل خرید را وارد کنید',
                pattern: {
                  value: /^\d+$/,
                  message: 'تعداد باید عدد باشد',
                },
              })}
              className="p-2 w-full h-10 rounded-[8px] focus:outline-none focus:ring-3 focus:ring-[var(--color-pink-primary)] dark:border-1 dark:border-[var(--color-gray-card)] text-[var(--color-black)] border-1 border-[var(--color-gray-secondary)] dark:text-[var(--color-white)] dark:bg-[var(--color-gray-textArea)]"
              type="number"
              placeholder="تعداد خرید را وارد کنید"
            />
            {errors.quantity && (
              <p className="text-red-500 text-sm mt-1">{errors.quantity.message}</p>
            )}
          </div>
          <div className="flex flex-col w-full gap-3">
            <label className="text-black dark:text-white">موجودی</label>
            <input
              {...register('balance', {
                required: 'موجودی را انتخاب کنید',
                pattern: {
                  value: /^\d+$/,
                  message: 'موجودی باید عدد باشد',
                },
              })}
              className="p-2 w-full h-10 rounded-[8px] focus:outline-none focus:ring-3 focus:ring-[var(--color-pink-primary)] dark:border-1 dark:border-[var(--color-gray-card)] text-[var(--color-black)] border-1 border-[var(--color-gray-secondary)] dark:text-[var(--color-white)] dark:bg-[var(--color-gray-textArea)]"
              type="number"
              placeholder="موجودی"
            />
            {errors.balance && (
              <p className="text-red-500 text-sm mt-1">{errors.balance.message}</p>
            )}
          </div>
        </div>
        <div className="flex gap-5">
          <button
            type="submit"
            className="bg-[var(--color-success-button)] hover:bg-[var(--color-success-button-hover)] hover:cursor-pointer rounded-[8px] p-2 text-white"
          >
            بروزرسانی محصول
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
