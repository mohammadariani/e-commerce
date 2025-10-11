import { useState } from 'react';
import Button from './UI/Button';
import SingleProductsAddComment from './UI/SingleProductsAddComment';
import SingleProductsshowComments from './UI/SingleProductsshowComments';
import SingleProductsrelated from './UI/SingleProductsrelated';

const categories = [
  { key: 'comment', label: 'ثبت نظر', Component: SingleProductsAddComment },
  {
    key: 'showComments',
    label: 'مشاهده نظرات',
    Component: SingleProductsshowComments,
  },
  { key: 'related', label: 'محصولات مرتبط', Component: SingleProductsrelated },
];

function ProductPageQuoteForm() {
  const [detailCategory, setDetailCategory] = useState('comment');

  return (
    <section className="p-6 w-3/4 mx-auto flex justify-between bg-[var(--color-gray-lite)] text-[var(--color-black)] dark:bg-[var(--color-bg-dark)] dark:text-[var(--color-white)]">
      <div className="flex flex-col items-start  gap-5 bg-[var(--color-gray-lite)] text-[var(--color-black)] dark:bg-[var(--color-bg-dark)] dark:text-[var(--color-white)]">
        {categories.map((categoriy) => (
          <Button
            key={categoriy.key}
            onClick={() => setDetailCategory(categoriy.key)}
            className={`${
              detailCategory === categoriy.key ? 'text-pink-500' : ''
            } cursor-pointer`}
          >
            {categoriy.label}
          </Button>
        ))}
      </div>

      <div className="w-[80%] ">
        {categories.map(
          (categoriy) =>
            detailCategory === categoriy.key && (
              <categoriy.Component key={categoriy.key} />
            )
        )}
      </div>

      <div></div>
    </section>
  );
}

export default ProductPageQuoteForm;
