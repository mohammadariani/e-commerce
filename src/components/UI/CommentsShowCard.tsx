import React from 'react';
import { comments } from './ProductPageComments';
import RatingDisplay from './RatingPrecision';

const CommentsShowCard = () => {
  return (
    <>
      {comments.map(({ id, commentsName, date, text, rating }) => (
        <section
          key={id}
          className="p-4"
        >
          {/* show comments card here   */}
          <div className="flex flex-col bg-[var(--color-white)] dark:bg-[var(--color-gray-textArea)] rounded-lg p-4 gap-3">
            <div className="flex flex-row justify-between items-center w-full">
              <h3 className="text-base font-bold">{commentsName}</h3>
              <p className="text-sm font-semibold">{date}</p>
            </div>
            <p className="mt-2">{text}</p>
            <div className="flex gap-2 items-center mt-2">
              <span>امتیاز:</span>
              {Math.round((rating ?? 0) * 100) / 100}
              <RatingDisplay
                productData={comments}
                selectedId={id}
              />
            </div>
          </div>
        </section>
      ))}
    </>
  );
};

export default CommentsShowCard;
