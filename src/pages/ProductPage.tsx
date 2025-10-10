import { productData } from '../components/productData';

import ProductpageItem from '../components/ProductpageItem';
import ProductPageQuoteForm from '../components/ProductPageQuoteForm';

const ProductPage = () => {
  return (
    <div>
      <ProductpageItem productData={productData} />
      {/* TODO */}
      <ProductPageQuoteForm />
    </div>
  );
};

export default ProductPage;
