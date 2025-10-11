import { Controller, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import Input from '../UI/Input';
import Button from '../UI/Button';
import TextArea from './TextArea';

interface AddCommentData {
  addRank: number;
  addComment: string;
}

const SingleProductsAddComment = () => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<AddCommentData>({
    defaultValues: {
      addRank: '',
      addComment: '',
    },
  });

  const onSubmit = async (data: AddCommentData) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success('نظر شما ارسال شد 😊');
      console.log('نظر شما ارسال شد ', data);
    } catch (error) {
      toast.error('خطا در ارسال نظر : ( لطفا مجدد تلاش کنید)');
    }
  };

  const onInvalid = (formErrors: Record<string, any>) => {
    Object.values(formErrors).forEach((error) => {
      toast.error(error?.message ?? 'فیلد نامعتبر');
    });
  };

  return (
    <div className="flex justify-center min-h-screen p-4 bg-[var(--color-gray-lite)] dark:bg-[var(--color-bg-dark)]">
      <form
        onSubmit={handleSubmit(onSubmit, onInvalid)}
        className="flex w-full max-w-md flex-col  p-6 md:p-8"
        dir="rtl"
      >
        <div className="flex flex-col mb-5">
          <label className="mb-1 text-sm text-gray-600"> امتیاز</label>
          <Controller
            name="addRank"
            control={control}
            rules={{ required: 'لطفا امتیاز خود را وارد نمائید' }}
            render={({ field }) => (
              <Input
                {...field}
                type="number"
                placeholder="لطفا امتیاز خود را وارد نمائید"
                className="w-full"
              />
            )}
          />
        </div>

        <div className="flex flex-col mb-5">
          <label className="mb-1 text-sm text-gray-600">ثبت نظر</label>
          <Controller
            name="addComment"
            control={control}
            rules={{ required: 'لطفا پیام خود را بنویسید' }}
            render={({ field }) => (
              <TextArea
                {...field}
                placeholder="لطفا پیام خود را بنویسید"
                ClassNames="w-full"
              />
            )}
          />
        </div>

        <Button
          className="w-full rounded-lg bg-gradient-to-r from-pink-500 to-pink-600 dark:bg-[#DB2777] py-3 text-white transition-all hover:from-pink-600 hover:to-pink-700"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'در حال ارسال...' : 'ارسال نظر'}
        </Button>
      </form>
    </div>
  );
};

export default SingleProductsAddComment;
