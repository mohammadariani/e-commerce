import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import Input from "../components/UI/Input";
import Button from "../components/UI/Button";

interface LoginFormData {
  username: string;
  password: string;
}

const Login = () => {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    defaultValues: { 
      username: "", 
      password: "" 
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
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
    <div className="flex min-h-screen items-center justify-center bg-[var(--color-gray-lite)] dark:bg-[var(--color-bg-dark)] p-4">
      
       
        <form
          onSubmit={handleSubmit(onSubmit, onInvalid)}
          className="flex w-full flex-col justify-center p-8 "
          dir="rtl"
        >
          <h2 className="mb-10 text-3xl font-bold text-gray-800 dark:text-white">ورود</h2>
          

          
          <div className="mb-5">
            <h3 className=" text-xl font-bold text-gray-800 pb-4 dark:text-white">ایمیل</h3>
            <Controller
              name="username"
              control={control}
              rules={{
                required: "نام کاربری الزامی است",
                minLength: {
                  value: 3,
                  message:"نام کاربری باید حداقل 3 کاراکتر باشد",
                },
              }}
              render={({ field }) => (
                <Input
                  {...field}
                  type="text "
                  label="نام و نام خانوادگی"
                  placeholder="ایمیل خود را وارد نمایید"
                  className="w-full "
                />
              )}
            />
          </div>

          
          <div className="mb-4">
           <h3 className=" text-xl font-bold text-gray-800 dark:text-white pb-4">رمزعبور</h3>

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

       

          <Button
            className="w-25 rounded-lg bg-gradient-to-r bg-[var(--color-pink-secondry)] dark:bg-[#DB2777] py-3 text-white transition-all hover:from-pink-600 hover:to-pink-700"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "در حال ارسال..." : "ورود"}
          </Button>

          <p className="mt-6  text-sm text-gray-600">
            عضو نیستید؟{" "}
            <Button 
              to="/register" 
              className="font-medium text-pink-500 hover:text-pink-600"
            >
              ثبت نام
            </Button>
          </p>
        </form>


        

        
          <img
            src="LoginPic-light.png"
            alt="login background"
            className="h-full w-3/5 object-cover"
          />



      </div>
    
  );
};

export default Login;
