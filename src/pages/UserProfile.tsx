import { useEffect } from "react";
import { Controller, useForm, type FieldErrors } from "react-hook-form";
import toast from "react-hot-toast";
import Input from "../components/UI/Input";
import Button from "../components/UI/Button";
import {
  getUserProfile,
  updateUserProfile,
  type UpdateUserProfileData,
} from "../api/requests/userProfile";

type ProfileFormData = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const UserProfile = () => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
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

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const profile = await getUserProfile();
        reset({
          name: profile.name || "",
          email: profile.email || "",
          password: "",
          confirmPassword: "",
        });
      } catch (error) {
        toast.error("خطا در بارگذاری پروفایل ⚠️");
        console.error(error);
      }
    };

    fetchUser();
  }, [reset]);

  const password = watch("password");

  const onSubmit = async (data: ProfileFormData) => {
    if (data.password !== data.confirmPassword) {
      toast.error("رمز عبور و تکرار آن مطابقت ندارند ❌");
      return;
    }

    const updateData: UpdateUserProfileData = {
      name: data.name,
      email: data.email,
    };
    if (data.password) updateData.password = data.password;

    try {
      const updatedUser = await updateUserProfile(updateData);
      toast.success(`اطلاعات شما با موفقیت به‌روزرسانی شد ✅`);
      console.log("Updated user:", updatedUser);
      reset({
        name: updatedUser.name,
        email: updatedUser.email,
        password: "",
        confirmPassword: "",
      });
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error("❌ خطا در ارسال :( لطفاً مجدداً تلاش کنید");
    }
  };

  const onInvalid = (formErrors: FieldErrors<ProfileFormData>) => {
    if (formErrors.name?.message) toast.error(formErrors.name.message);
    if (formErrors.email?.message) toast.error(formErrors.email.message);
    if (formErrors.password?.message) toast.error(formErrors.password.message);
    if (formErrors.confirmPassword?.message)
      toast.error(formErrors.confirmPassword.message);
  };

  return (
    <div className="min-h-screen flex flex-col text-black dark:text-white  items-center mt-12 p-4">
      <form
        onSubmit={handleSubmit(onSubmit, onInvalid)}
        className="w-full max-w-lg   gap-4"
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
              {...field}
              type="text"
              label="نام"
              placeholder="نام"
              className=""
            />
          )}
        />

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
              {...field}
            />
          )}
        />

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
              {...field}
            />
          )}
        />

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
              {...field}
            />
          )}
        />

        <div className="flex justify-between items-center">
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

export default UserProfile;
