import SingleProductInformation from '../components/SingleProductInformation';
import { useParams } from "react-router-dom";
import ProductPageQuoteForm from '../components/ProductPageQuoteForm';
import React, { createContext, useContext } from "react";

export const IdContext = createContext();

const ProductPage = () => {
  const { id } = useParams<{id : string}>();
  
  return (
    <IdContext.Provider value={id} >
      <div>
        <SingleProductInformation id={id} />
        <ProductPageQuoteForm />
      </div>
    </IdContext.Provider>
   
  );
};

export default ProductPage;
