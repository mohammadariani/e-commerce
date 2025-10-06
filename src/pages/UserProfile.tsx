import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import Input from "../components/UI/Input";
import Button from "../components/UI/Button";

type ProfileFormData = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const Profile = () => {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
  } = useForm<ProfileFormData>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const password = watch("password");

  const onSubmit = async (data: ProfileFormData) => {
    try {
      toast.success(`خوش آمدید ${data.name} 🙂`);
      console.log("✅ فرم ارسال شد:", data);
      reset();
    } catch (err) {
      toast.error("❌ خطا در ارسال :( لطفاً مجدداً تلاش کنید");
    }
  };

  const onInvalid = (formErrors: any) => {
    Object.entries(formErrors).forEach(([_, err]) => {
      const msg = (err as any)?.message ?? "فیلد نامعتبر";
      toast.error(msg);
    });
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center mt-12 p-4">
      <form
        onSubmit={handleSubmit(onSubmit, onInvalid)}
        className="w-full max-w-md  flex flex-col items-start gap-4"
      >
        <h2 className="text-xl font-semibold mb-4">به‌روزرسانی پروفایل</h2>

        {/* نام */}
        <Controller
          name="name"
          control={control}
          rules={{
            required: "نام الزامی است",
            minLength: { value: 3, message: "نام باید حداقل ۳ کاراکتر باشد" },
          }}
          render={({ field }) => (
            <Input
              type="text"
              label="نام"
              placeholder="نام خود را وارد نمایید"
              className=" bg-[var(--color-white)] dark:bg-[#141516] border border-gray-300 dark:border-[#3F4043] p-[10px] rounded focus:ring-pink-500"
              {...field}
            />
          )}
        />

        {errors.name && (
          <p className="text-red-500 text-sm">{errors.name.message}</p>
        )}

        {/* ایمیل  :name@example.com*/}
        <Controller
          name="email"
          control={control}
          rules={{
            required: "ایمیل الزامی است",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "فرمت ایمیل صحیح نیست",
            },
          }}
          render={({ field }) => (
            <Input
              type="email"
              label="ایمیل"
              placeholder="ایمیل خود را وارد نمایید"
              className=" bg-[var(--color-white)] dark:bg-[#141516] border border-gray-300 dark:border-[#3F4043] p-[10px] rounded focus:ring-pink-500"
              {...field}
            />
          )}
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        )}

        {/* رمز عبور */}
        <Controller
          name="password"
          control={control}
          rules={{
            required: "رمز عبور الزامی است",
            minLength: {
              value: 6,
              message: "رمز عبور باید حداقل ۶ کاراکتر باشد",
            },
          }}
          render={({ field }) => (
            <Input
              type="password"
              label="رمز عبور"
              placeholder="رمز عبور خود را وارد نمایید"
              className=" bg-[var(--color-white)] dark:bg-[#141516] border border-gray-300 dark:border-[#3F4043] p-[10px] rounded focus:ring-pink-500"
              {...field}
            />
          )}
        />
        {errors.password && (
          <p className="text-red-500 text-sm">{errors.password.message}</p>
        )}

        {/* تکرار رمز عبور */}
        <Controller
          name="confirmPassword"
          control={control}
          rules={{
            required: "تکرار رمز عبور الزامی است",
            validate: (value) =>
              value === password || "رمز عبور و تکرار آن مطابقت ندارند",
          }}
          render={({ field }) => (
            <Input
              type="password"
              label="تکرار رمز عبور"
              placeholder="تکرار رمز عبور خود را وارد نمایید"
              className=" bg-[var(--color-white)] dark:bg-[#141516] border border-gray-300 dark:border-[#3F4043]  p-[10px] rounded focus:ring-pink-500"
              {...field}
            />
          )}
        />
        {errors.confirmPassword && (
          <p className="text-red-500 text-sm">
            {errors.confirmPassword.message}
          </p>
        )}

        <div className="flex justify-between items-center w-[640px]">
          <Button
            type="button"
            className="text-white bg-[var(--color-pink-secondry)] dark:bg-[#DB2777] py-[8px] px-[12px] h-[48px] rounded-full mt-2"
          >
            سفارشات من
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="text-white bg-[var(--color-pink-secondry)] dark:bg-[#DB2777] py-[8px] px-[12px] h-[48px] rounded-full mt-2"
          >
            {isSubmitting ? "در حال ارسال..." : "به‌روزرسانی"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default Profile;
