type filterOption = {
  id: number;
  brand: string;
};
const filterOption: filterOption[] = [
  { id: 1, brand: "Apple" },
  { id: 2, brand: "Microsoft" },
  { id: 3, brand: "Microsoft" },
];

const FilterUserShop = () => {
  return (
    <div className=" bg-[var(--color-gray)]  ml-8 mt-4  flex flex-col gap-3  items-center  w-[40%] h-screen ">
      <div className="w-[90%]  flex flex-col gap-2 ">
        <div className=" mt-4 px-2 py-3 rounded-full  bg-[var(--color-white)]">
          <p className="text-center text-black">فیلتر برند</p>
        </div>
        {filterOption.map((category) => {
          return (
            <div className="flex justify-between w-[70%]  mr-3 mt-2 ">
              <label
                htmlFor={`brand-${category.id}`}
                className="flex items-center gap-3 w-full cursor-pointer mt-3"
              >
                <input
                  id={`brand-${category.id}`}
                  type="checkbox"
                  value={category.brand}
                  className="appearance-none w-5 h-5 border-2 border-gray-500 rounded-full 
                 checked:bg-[var(--color-pink-secondry)] checked:border-[var(--color-pink-secondry)] 
                 relative cursor-pointer transition duration-200
                 before:content-['✔'] before:absolute before:inset-0 before:flex 
                 before:items-center before:justify-center before:text-white 
                 before:opacity-0 checked:before:opacity-100"
                />
                <span className="text-[var(--color-black)]">
                  {category.brand}
                </span>
              </label>
            </div>
          );
          
        })}
         <div className=" mt-4 px-2 py-3 rounded-full  bg-[var(--color-white)]">
          <p className="text-center text-black">فیلتر قیمت</p>
        </div>
        <div className="mx-auto mt-4 flex flex-col gap-9">
          <input 
          type="text" 
          placeholder="قیمت را وارد نمایید" 
          className="bg-[var(--color-white)] border rounded-xl p-2 mr-2 w-[90%]
           placeholder:text-[var(--color-black)] placeholder:text-sm "/>
          <button className="bg-[var(--color-gray)] text-[var(--color-black)] border   mr-2 w-[90%] ">حذف فیلترها</button>
        </div>
        
      </div>
      {/* <p>ali</p> */}
    </div>
  );
};

// color
// bg-[var(--color-bg-dark)]
export default FilterUserShop;
