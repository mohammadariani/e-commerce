

import { Controller, useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import Input from "../components/UI/Input";
import Button from "../components/UI/Buttom";


interface RegisterFormData {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const Register = () => {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
  } = useForm<RegisterFormData>({
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const password = watch("password");

  const onSubmit = async (data: RegisterFormData) => {
    try {
      // شبیه‌سازی ارسال به سرور
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success(`ثبت نام با موفقیت انجام شد! خوش آمدید ${data.fullName} 🎉`);
      console.log("فرم ثبت نام ارسال شد:", data);
    } catch (err) {
      toast.error("خطا در ثبت نام :( لطفاً مجدداً تلاش کنید");
    }
  };

  const onInvalid = (formErrors: any) => {
    Object.entries(formErrors).forEach(([key, err]: [string, any]) => {
      const msg = err?.message ?? "فیلد نامعتبر";
      toast.error(msg);
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <div className="flex w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-xl">
        {/* بخش تصویر */}
        <div className="hidden w-1/2 lg:block">
          <img
            src="/auth-light.png"
            alt="register background"
            className="h-full w-full object-cover"
          />
        </div>

        {/* بخش فرم */}
        <form
          onSubmit={handleSubmit(onSubmit, onInvalid)}
          className="flex w-full flex-col justify-center p-8 lg:w-1/2 lg:p-12"
          dir="rtl"
        >
          <h2 className="mb-2 text-3xl font-bold text-gray-800">ثبت نام</h2>
          <p className="mb-8 text-sm text-gray-500">
            حساب کاربری جدید ایجاد کنید
          </p>

          {/* نام و نام خانوادگی */}
          <div className="mb-4">
            <Controller
              name="fullName"
              control={control}
              rules={{
                required: "نام و نام خانوادگی الزامی است",
                minLength: {
                  value: 3,
                  message: "نام و نام خانوادگی باید حداقل 3 کاراکتر باشد",
                },
              }}
              render={({ field }) => (
                <Input
                  {...field}
                  type="text"
                  label="نام و نام خانوادگی"
                  placeholder="نام و نام خانوادگی"
                  className="w-full"
                />
              )}
            />
          </div>

          {/* ایمیل */}
          <div className="mb-4">
            <Controller
              name="email"
              control={control}
              rules={{
                required: "ایمیل الزامی است",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "فرمت ایمیل نامعتبر است",
                },
              }}
              render={({ field }) => (
                <Input
                  {...field}
                  type="email"
                  label="ایمیل"
                  placeholder="example@email.com"
                  className="w-full"
                />
              )}
            />
          </div>

          {/* رمز عبور */}
          <div className="mb-4">
            <Controller
              name="password"
              control={control}
              rules={{
                required: "رمز عبور الزامی است",
                minLength: {
                  value: 8,
                  message: "رمز عبور باید حداقل 8 کاراکتر باشد",
                },
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                  message: "رمز عبور باید شامل حروف بزرگ، کوچک و عدد باشد",
                },
              }}
              render={({ field }) => (
                <Input
                  {...field}
                  type="password"
                  label="رمز عبور"
                  placeholder="••••••••"
                  className="w-full"
                />
              )}
            />
          </div>

          {/* تکرار رمز عبور */}
          <div className="mb-6">
            <Controller
              name="confirmPassword"
              control={control}
              rules={{
                required: "تکرار رمز عبور الزامی است",
                validate: (value) =>
                  value === password || "رمز عبور و تکرار آن یکسان نیست",
              }}
              render={({ field }) => (
                <Input
                  {...field}
                  type="password"
                  label="تکرار رمز عبور"
                  placeholder="••••••••"
                  className="w-full"
                />
              )}
            />
          </div>

          <Button
            className="w-full rounded-lg bg-gradient-to-r from-pink-500 to-pink-600 py-3 text-white transition-all hover:from-pink-600 hover:to-pink-700"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "در حال ثبت نام..." : "ثبت نام"}
          </Button>

          <p className="mt-6 text-center text-sm text-gray-600">
            قبلاً ثبت نام کرده اید؟{" "}
            <Link 
              to="/login" 
              className="font-medium text-pink-500 hover:text-pink-600"
            >
              ورود
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;