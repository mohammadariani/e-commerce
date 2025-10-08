import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import Input from "../components/UI/Input";
import Button from "../components/UI/Button";

interface RegisterFormData {
  username: string;
  email: string;
  password: string;
  repassword: string;
}
const Login = () => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<RegisterFormData>({
    defaultValues: {
      username: "",
      email: "",
      password: "",
      repassword: "",
    },
  });

  const onSubmit = async (data: RegisterFormData) => {
    if (data.password !== data.repassword) {
      toast.error("رمز عبور و تکرار آن یکسان نیست!");
      return;
    }

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      toast.success(`خوش آمدید 🙂`);
      console.log("فرم ورود ارسال شد:", data);
    } catch (err) {
      toast.error("خطا در ورود :( لطفاً مجدداً تلاش کنید");
    }
  };

  const onInvalid = (formErrors) => {
    Object.entries(formErrors).forEach(([key, err]) => {
      const msg = err?.message ?? "فیلد نامعتبر";
      toast.error(msg);
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center pr-10 gap-48 bg-[var(--color-gray-lite)] dark:bg-[var(--color-bg-dark)] p-4 overflow-hidden">
      <form
        onSubmit={handleSubmit(onSubmit, onInvalid)}
        className="flex w-full max-w-md flex-col justify-center p-6 md:p-8"
        dir="rtl"
      >
        <h2 className="mb-10 text-3xl font-bold text-gray-800 dark:text-white">
          ورود
        </h2>

        <div className="mb-5">
          <Controller
            name="username"
            control={control}
            rules={{
              required: "نام کاربری الزامی است",
              minLength: {
                value: 3,
                message: "نام کاربری باید حداقل 3 کاراکتر باشد",
              },
            }}
            render={({ field }) => (
              <Input
                {...field}
                type="text"
                label="نام "
                placeholder="نام خود را وارد کنید"
                className="w-full"
              />
            )}
          />
        </div>

        <div className="mb-5">
          <Controller
            name="email"
            control={control}
            rules={{
              required: " ایمیل الزامی است",
            }}
            render={({ field }) => (
              <Input
                {...field}
                type="text"
                label="ایمیل"
                placeholder="ایمیل خود را وارد کنید"
                className="w-full"
              />
            )}
          />
        </div>

        <div className="mb-4">
          <Controller
            name="password"
            control={control}
            rules={{
              required: "رمز عبور الزامی است",
              minLength: {
                value: 6,
                message: "رمز عبور باید حداقل 6 کاراکتر باشد",
              },
            }}
            render={({ field }) => (
              <Input
                {...field}
                type="password"
                label="رمز عبور"
                placeholder="رمزعبور خود را وارد نمایید"
                className="w-full"
              />
            )}
          />
        </div>

        <div className="mb-4">
          <Controller
            name="repassword"
            control={control}
            rules={{
              required: "تکرار رمز عبور الزامی است",
              minLength: {
                value: 6,
                message: "تکرار رمز عبور باید حداقل 6 کاراکتر باشد",
              },
            }}
            render={({ field }) => (
              <Input
                {...field}
                type="password"
                label="تکرار رمز عبور"
                placeholder="رمزعبور خود را وارد نمایید"
                className="w-full"
              />
            )}
          />
        </div>

        <Button
          className="w-full rounded-lg bg-gradient-to-r bg-[var(--color-pink-secondry)] dark:bg-[#DB2777] py-3 text-white transition-all hover:from-pink-600 hover:to-pink-700"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "در حال ارسال..." : "ورود"}
        </Button>

        <p className="mt-6 text-sm text-gray-600">
          عضو هستید؟{" "}
          <Button
            to="/login"
            className="font-medium text-pink-500 hover:text-pink-600"
          >
            ورود
          </Button>
        </p>
      </form>

      <img
        src="LoginPic-light.png"
        alt="login background"
        className="hidden md:block h-auto w-[45%]  object-contain ml-6"
      />
    </div>
  );
};

export default Login;
