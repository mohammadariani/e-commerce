import React, { useMemo, useEffect, useState } from "react";
import CommentsShowCard from "./UI/CommentsShowCard";
import getSingleProducts from "../api/requests/singleProduct";
const SingleProductsshowComments = ({ currentProductId }) => {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    const realComments = async () => {
      const data = await getSingleProducts(currentProductId);
      //console.log(data);
      const commentsArray = Object.values(data.reviews);
      setComments(commentsArray);
    };
    realComments();
  }, [currentProductId]);

  const randomComments = useMemo(() => {
    const min = 3;
    const max = 7;
    const randomCount = Math.floor(Math.random() * (max - min + 1)) + min;
    // console.log("🎲 randomCount =", randomCount);
    return comments.slice(0, randomCount);
  }, [comments]); // فقط یک بار اجرا می‌شود ✅

  return (
    <div className="">
      <div className="mx-auto bg-[var(--color-gray-lite)] dark:bg-[var(--color-bg-dark)] ">
        <div className="flex flex-col gap-8  bg-[var(--color-gray-lite)] text-[var(--color-black)] dark:bg-[var(--color-bg-dark)] dark:text-[var(--color-white)]">
          {comments.map((comment) => (
            <CommentsShowCard
              key={comment._id}
              commentsName={comment.name}
              text={comment.comment}
              date={comment.date}
              rating={comment.rating}
              currentProductId={currentProductId}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SingleProductsshowComments;
