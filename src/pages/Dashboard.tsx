import React from "react";
import AdminDashboardCard from "../components/AdminDashboardCard";
import REchartAdminDashbord from "../components/RechartsAdminDashbord";
const Dashboard = () => {
  return (
    <div className=" flex flex-col items-center max-w-[1584px] mx-auto gap-50">
      <div className="flex items-center w-full justify-center gap-30 mt-[100px]">
        <AdminDashboardCard icon="$" title="فروش کل" value="۱۰۰ تومان" />
        <AdminDashboardCard icon="&" title=" مشتری ها" value="۱۰" />
        <AdminDashboardCard icon="@" title="سفارشات" value="۱۰۰" />
      </div>
      <div className="flex items-center max-w-[1584px] w-full justify-center pt-[50px]">
        <REchartAdminDashbord />
      </div>
    </div>
  );
};

export default Dashboard;
