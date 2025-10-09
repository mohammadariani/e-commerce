import { useState } from "react";
import { FaDollarSign, FaShopify } from "react-icons/fa";
import { FaUsers } from "react-icons/fa6";
import REchartAdminDashbord from "../components/RechartsAdminDashbord";
import AdmainDashboardStatusCard from "../components/AdmainDashboardStatusCard";

interface DashboardCardData {
  id: number;
  icon: SVGRectElement;
  title: string;
  data: number;
  word: string;
}
const AdminDashboard = () => {

  const [admainDashboardCardDatas] = useState<DashboardCardData[]>([
    { id: 1, icon: <FaDollarSign />, title: "فروش کل", data: 0, word: "تومان" },
    { id: 2, icon: <FaUsers />, title: "مشتری ها", data: 10, word: "نفر" },
    { id: 3, icon: <FaShopify />, title: "سفارشات", data: 100, word: "ارسال" },
  ]);

  return (
    <div className=" flex flex-col items-center max-w-[1584px] mx-auto gap-20 mt-10">
      <div className="w-[75%] mx-auto grid grid-cols-1 md:grid-cols-3 gap-25 p-4">
        {admainDashboardCardDatas.map((card) => (
          <AdmainDashboardStatusCard {...card} key={card.id} />
        ))}
      </div>
      <div className="  max-w-[1584px] w-full ">
        <h2 className="mb-4 text-xl font-bold">نمودار فروش</h2>
        <REchartAdminDashbord />
        <h3 className="text-center text-xl">تاریخ</h3>
      </div>
    </div>
  );
};

export default AdminDashboard;
