import Input from "./UI/Input";

type filterOption = {
  id: number;
  brand: string;
};
const filterOption: filterOption[] = [
  { id: 1, brand: "Apple" },
  { id: 2, brand: "Microsoft" },
  { id: 3, brand: "Microsoft" },
  { id: 3, brand: "Microsoft" },
  { id: 3, brand: "Microsoft" },
  { id: 3, brand: "Microsoft" },
  { id: 3, brand: "Microsoft" },
];

const FilterUserShop = () => {
  return (
    <div className=" bg-[var(--color-gray)] dark:bg-[var(--color-bg-dark)] h-[650px]  ml-15 mt-4  flex flex-col gap-3  items-center  w-[15%] rounded-xl " >
      <div className="w-[90%]  flex flex-col gap-2 ">
        <div className=" mt-4 px-2 py-3 rounded-full  bg-[var(--color-white)] dark:bg-[var(--color-black)]">
          <p className="text-center text-black dark:text-[var(--color-whit)]">فیلتر برند</p>
        </div>
        {filterOption.map((category) => {
          return (
            <div className="flex justify-between w-[70%]  mr-3 mt-2 " key={category.id}>
              <label
                htmlFor={`brand-${category.id}`}
                className="flex items-center gap-3 w-full cursor-pointer mt-3"
              >
                <input
                  id={`brand-${category.id}`}
                  type="checkbox"
                  value={category.brand}
                  className="appearance-none w-5 h-5 border-2 border-gray-500 rounded-full dark:bg-[var(--color-white)]
                 checked:bg-[var(--color-pink-secondry)] checked:border-[var(--color-pink-secondry)] 
                 relative cursor-pointer transition duration-200
                 before:content-['✔'] before:absolute before:inset-0 before:flex 
                 before:items-center before:justify-center before:text-white 
                 before:opacity-0 checked:before:opacity-100"
                />
                <span className="text-[var(--color-black)] dark:text-[var(--color-white)]">
                  {category.brand}
                </span>
              </label>
            </div>
          );
          
        })}
         <div className=" mt-4 px-2 py-3 rounded-full  bg-[var(--color-white)] dark:bg-[var(--color-black)]">
          <p className="text-center text-black dark:text-[var(--color-white)]">فیلتر قیمت</p>
        </div>
        <div className="mx-auto mt-4 flex flex-col gap-9">
          <Input 
          type="text" 
          placeholder="قیمت را وارد نمایید" 
          />
          <button className="bg-[var(--color-gray)] dark:bg-[var(--color-bg-dark)] cursor-pointer py-1 px-1.5 rounded-xl hover:bg-gray-400 dark:text-[var(--color-white)] text-[var(--color-black)] border   mr-2 w-[90%] ">حذف فیلترها</button>
        </div>
        
      </div>
     
    </div>
  );
};


export default FilterUserShop;
