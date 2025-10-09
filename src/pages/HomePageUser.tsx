import HomePageUserGrid from '../components/UI/HomePageUserGrid';
import { productData } from '../components/productData';
import ProductSlider from '../components/UI/ProductSlider';
import EspecialProducts from '../components/UI/EspecialProducts';

const HomePageUser = () => {
  return (
    <div className="w-[95%] mb-24 mt-4 mx-auto justify-between ">
      <section className="flex justify-between items-start mb-8">
        <HomePageUserGrid productData={productData} />
        <ProductSlider />
      </section>
      <EspecialProducts productData={productData} />
    </div>
  );
};

export default HomePageUser;
