import React, { useMemo, useEffect, useState } from "react";
import getSingleProducts from "../../api/requests/singleProduct";
import { comments } from "./ProductPageComments";
import RatingDisplay from "./RatingPrecision";

const CommentsShowCard = ({ currentProductId }) => {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    const realComments = async () => {
      const data = await getSingleProducts(currentProductId);
      // console.log(data.reviews);
      const commentsArray = Object.values(data.reviews);
      setComments(commentsArray);
    };
    realComments();
  }, [currentProductId]);

  return (
    <>
      {comments.map(({ _id, name, date, comment, rating }) => (
        <section key={_id} className="p-4">
          {/* show comments card here   */}
          <div className="flex flex-col bg-[var(--color-white)] dark:bg-[var(--color-gray-textArea)] rounded-lg p-4 gap-3">
            <div className="flex flex-row justify-between items-center w-full">
              <h3 className="text-base font-bold">{name}</h3>
              <p className="text-sm font-semibold">{date}</p>
            </div>
            <p className="mt-2">{comment}</p>
            <div className="flex gap-2 items-center mt-2">
              <span>امتیاز:</span>
              {Math.round((rating ?? 0) * 100) / 100}
              <RatingDisplay rating={rating} />
            </div>
          </div>
        </section>
      ))}
    </>
  );
};

export default CommentsShowCard;
