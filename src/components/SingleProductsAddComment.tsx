import { useState } from "react";
import TextArea from "./UI/TextArea";
import React, { createContext, useContext } from "react";
import { IdContext } from '../pages/ProductPage';
import { Controller, useForm } from 'react-hook-form';

export default function SingleProductsAddComment() {
  


  const { register , handleSubmit, formState: { errors }} = useForm();
  const id = useContext(IdContext)
  const onSubmit = (data) => {
    console.log({ data });
    console.log(id)
    alert(JSON.stringify(data));
  };  


  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-[#0e0e0e] text-gray-100 p-6 rounded-lg max-w-3xl mx-auto flex flex-col gap-4 w-full"
    >
      <div className="flex flex-col gap-2">
        <label className="text-gray-300">امتیاز</label>
        <select
          {...register("rating", { required: "لطفا امتیاز را وارد کنید" })}
          className="bg-[#151515] border border-gray-700 rounded-md p-2 text-gray-200 focus:outline-none focus:border-pink-500"
        >
          <option value="">انتخاب امتیاز</option>
          <option value="1">۱</option>
          <option value="2">۲</option>
          <option value="3">۳</option>
          <option value="4">۴</option>
          <option value="5">۵</option>
        </select>
      </div>

      <TextArea
      {...register("comment", { required: "لطفا نظر خود را وارد کنید" })}
        label="نظر"
        placeholder="نظر خود را وارد نمایید"
      />

      <button
        type="submit"

        className="bg-pink-600 hover:bg-pink-700 text-white rounded-md py-2 px-4 mt-2 transition-all"
      >
        ثبت نظر
      </button>
    </form>
  );
}
