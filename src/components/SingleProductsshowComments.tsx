import React, { useMemo } from 'react';
import { comments } from './UI/ProductPageComments';
import CommentsShowCard from './UI/CommentsShowCard';

const SingleProductsshowComments = () => {
  // 🧩 تولید عدد رندومی بین 7 تا 14 فقط یک بار در اولین رندر
  const randomComments = useMemo(() => {
    const min = 3;
    const max = 7;
    const randomCount = Math.floor(Math.random() * (max - min + 1)) + min;
    console.log('🎲 randomCount =', randomCount);
    return comments.slice(0, randomCount);
  }, []); // فقط یک بار اجرا می‌شود ✅

  return (
    <div className="">
      <div className="mx-auto bg-[var(--color-gray-lite)] dark:bg-[var(--color-bg-dark)] ">
        <div className="flex flex-col gap-8  bg-[var(--color-gray-lite)] text-[var(--color-black)] dark:bg-[var(--color-bg-dark)] dark:text-[var(--color-white)]">
          {randomComments.map((comment) => (
            <CommentsShowCard
              key={comment.id}
              commentsName={comment.commentsName}
              text={comment.text}
              date={comment.date}
              rating={comment.rating}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SingleProductsshowComments;
