import { useState, useEffect, useCallback, ChangeEvent } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useForm, type FieldErrors } from "react-hook-form";
import api from "../api/axios";
import getSingleProducts from "../api/requests/singleProduct";
import { allCategories } from "../api/requests/getAllCategories";

type FormData = {
  name: string;
  price: string;
  description: string;
  quantity: string;
  balance: string;
  category: string;
  image?: string;
};

const AdminEditProduct = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [categories, setCategories] = useState<{ _id: string; name: string }[]>([]);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(true);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>();

  // ===================== دریافت دسته‌بندی‌ها =====================
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await allCategories();
        const categoriesData = res.data || res;
        if (!Array.isArray(categoriesData)) throw new Error("داده‌های دسته‌بندی معتبر نیستند");
        setCategories(categoriesData);
      } catch (error) {
        console.error("❌ خطا در دریافت دسته‌بندی‌ها:", error);
        toast.error("مشکل در دریافت دسته‌بندی‌ها");
      }
    };
    fetchCategories();
  }, []);

  // ===================== دریافت محصول =====================
  useEffect(() => {
    if (!productId) return;
    if (categories.length === 0) return; // صبر تا دسته‌بندی‌ها آماده شوند

    const fetchProduct = async () => {
      try {
        const data = await getSingleProducts(productId);
        if (!data || !data._id) {
          toast.error("محصول یافت نشد");
          setLoading(false);
          return;
        }

        const matchedCategory = categories.find(
          (cat) => cat._id === data.category || cat.name === data.category
        );

        const productData: FormData = {
          name: data.name || "",
          price: data.price?.toString() || "0",
          description: data.description || "",
          quantity: data.quantity?.toString() || data.countInStock?.toString() || "0",
          balance: data.countInStock?.toString() || "0",
          category: matchedCategory?._id || "",
          image: data.image || "",
        };

        reset(productData);
        setImagePreview(data.image || "https://via.placeholder.com/800x480");
        setLoading(false);
      } catch (error) {
        console.error("❌ خطا در دریافت محصول:", error);
        toast.error("خطا در بارگذاری محصول");
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId, categories]); // ✅ حذف reset از dependency list

  // ===================== تغییر تصویر =====================
  const handleImageChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const objectUrl = URL.createObjectURL(file);
      setImagePreview(objectUrl);
    }
  }, []);

  // ===================== ارسال فرم =====================
  const onSubmit = async (data: FormData) => {
    try {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("price", data.price);
      formData.append("description", data.description);
      formData.append("quantity", data.quantity);
      formData.append("countInStock", data.balance || data.quantity);
      formData.append("category", data.category);

      // ✅ اگر عکس جدید انتخاب شده بود
      if (imageFile) {
        formData.append("image", imageFile);
      }

      const response = await api.put(`/products/${productId}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response.status >= 200 && response.status < 300) {
        toast.success("ویرایش محصول با موفقیت انجام شد 🎉");

        // ✅ اگر عکس جدید آپلود شده بود، عکس جدید را نمایش بده
        if (imageFile) {
          const newImageUrl = URL.createObjectURL(imageFile);
          setImagePreview(newImageUrl);
          setImageFile(null);
        }

        reset(data);
      } else {
        toast.error(`خطا در به‌روزرسانی محصول: ${response.status}`);
      }
    } catch (error: any) {
      console.error("❌ خطا در ارتباط با سرور:", error);
      toast.error(`خطا در ارتباط با سرور: ${error.message || "ناشناخته"}`);
    }
  };

  // ===================== مدیریت خطاهای فرم =====================
  const onError = (errors: FieldErrors<FormData>) => {
    Object.values(errors)
      .filter((error) => error.message)
      .forEach((error) => toast.error(error.message));
  };

  // ===================== حذف محصول =====================
  const handleDelete = async () => {
    try {
      await api.delete(`/products/${productId}`);
      toast.success("محصول با موفقیت حذف شد 🎉");
      setTimeout(() => navigate("/admin/allproduct"), 2500);
    } catch (error) {
      console.error("❌ خطا در حذف محصول:", error);
      toast.error("خطا در حذف محصول");
    }
  };

  if (loading) return <p className="text-center py-12">در حال بارگذاری...</p>;

  return (
    <form
      className="flex flex-col items-center justify-center py-12"
      onSubmit={handleSubmit(onSubmit, onError)}
    >
      <div className="flex flex-col w-[50%] justify-center gap-4">
        {/* تصویر */}
        <div className="relative flex items-center justify-center border-2 border-dashed w-full border-gray-300 dark:border-[var(--color-gray-card)] rounded-lg bg-white dark:bg-[var(--color-gray-textArea)] h-64 cursor-pointer hover:border-gray-400 dark:hover:border-[var(--color-gray-secondary)] transition">
          <img
            className="w-[80%] h-[80%] object-contain rounded-lg"
            src={imagePreview ?? "https://via.placeholder.com/800x480"}
            alt="Product"
          />
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="absolute inset-0 opacity-0 cursor-pointer"
          />
        </div>

        {/* سایر فیلدها */}
        <div className="flex flex-col gap-2">
          <label className="text-black dark:text-white">نام</label>
          <input
            {...register("name", { required: "نام محصول را وارد کنید" })}
            placeholder="نام محصول را وارد کنید"
            autoComplete="off"
            className="p-2 w-full h-10 rounded-[8px] border border-[var(--color-gray-secondary)] dark:border-[var(--color-gray-card)] dark:bg-[var(--color-gray-textArea)] dark:text-[var(--color-white)] text-[var(--color-black)] focus:outline-none focus:ring-2 focus:ring-[var(--color-pink-primary)]"
          />
          {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
        </div>

        <div className="flex gap-5 w-full">
          <div className="flex flex-col w-full gap-2">
            <label className="text-black dark:text-white">قیمت</label>
            <input
              {...register("price", {
                required: "قیمت را وارد کنید",
                pattern: { value: /^\d+$/, message: "قیمت باید عدد باشد" },
              })}
              placeholder="مثلاً 250000"
              autoComplete="off"
              className="p-2 w-full h-10 rounded-[8px] border border-[var(--color-gray-secondary)] dark:border-[var(--color-gray-card)] dark:bg-[var(--color-gray-textArea)] dark:text-[var(--color-white)] text-[var(--color-black)] focus:outline-none focus:ring-2 focus:ring-[var(--color-pink-primary)]"
            />
            {errors.price && <p className="text-red-500 text-sm">{errors.price.message}</p>}
          </div>

          <div className="flex flex-col w-full gap-2">
            <label className="text-black dark:text-white">موجودی</label>
            <input
              {...register("balance", {
                required: "موجودی را وارد کنید",
                pattern: { value: /^\d+$/, message: "موجودی باید عدد باشد" },
              })}
              placeholder="مثلاً 100"
              autoComplete="off"
              className="p-2 w-full h-10 rounded-[8px] border border-[var(--color-gray-secondary)] dark:border-[var(--color-gray-card)] dark:bg-[var(--color-gray-textArea)] dark:text-[var(--color-white)] text-[var(--color-black)] focus:outline-none focus:ring-2 focus:ring-[var(--color-pink-primary)]"
            />
            {errors.balance && <p className="text-red-500 text-sm">{errors.balance.message}</p>}
          </div>
        </div>

        <div className="flex gap-5 w-full">
          <div className="flex flex-col w-full gap-2">
            <label className="text-black dark:text-white">تعداد قابل خرید</label>
            <input
              {...register("quantity", {
                required: "تعداد قابل خرید را وارد کنید",
                pattern: { value: /^\d+$/, message: "تعداد باید عدد باشد" },
              })}
              placeholder="مثلاً 10"
              autoComplete="off"
              className="p-2 w-full h-10 rounded-[8px] border border-[var(--color-gray-secondary)] dark:border-[var(--color-gray-card)] dark:bg-[var(--color-gray-textArea)] dark:text-[var(--color-white)] text-[var(--color-black)] focus:outline-none focus:ring-2 focus:ring-[var(--color-pink-primary)]"
            />
            {errors.quantity && <p className="text-red-500 text-sm">{errors.quantity.message}</p>}
          </div>

          <div className="flex flex-col w-full gap-2">
            <label className="text-black dark:text-white">دسته‌بندی</label>
            <select
              {...register("category", { required: "دسته‌بندی را انتخاب کنید" })}
              className="p-2 w-full h-10 rounded-[8px] border border-[var(--color-gray-secondary)] dark:border-[var(--color-gray-card)] dark:bg-[var(--color-gray-textArea)] dark:text-[var(--color-white)] text-[var(--color-black)] focus:outline-none focus:ring-2 focus:ring-[var(--color-pink-primary)]"
            >
              <option value="">انتخاب کنید...</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
            {errors.category && <p className="text-red-500 text-sm">{errors.category.message}</p>}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-black dark:text-white">توضیحات</label>
          <textarea
            {...register("description", { required: "توضیحات را وارد کنید" })}
            placeholder="توضیحات محصول را وارد کنید"
            autoComplete="off"
            className="p-2 rounded-[8px] h-32 border border-[var(--color-gray-secondary)] dark:border-[var(--color-gray-card)] dark:bg-[var(--color-gray-textArea)] dark:text-[var(--color-white)] text-[var(--color-black)] focus:outline-none focus:ring-2 focus:ring-[var(--color-pink-primary)]"
          />
          {errors.description && <p className="text-red-500 text-sm">{errors.description.message}</p>}
        </div>

        <div className="flex gap-5 mt-4">
          <button
            type="submit"
            className="bg-green-700 hover:bg-green-600 text-white cursor-pointer rounded-[8px] p-2 px-4 transition-colors"
          >
            بروزرسانی محصول
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="bg-red-700 hover:bg-red-600 text-white cursor-pointer rounded-[8px] p-2 px-4 transition-colors"
          >
            حذف محصول
          </button>
        </div>
      </div>
    </form>
  );
};

export default AdminEditProduct;
