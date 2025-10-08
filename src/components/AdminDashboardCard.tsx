type AdminDashboardCardProps = {
  icon: string;
  title: string;
  value: string;
};

const AdminDashboardCard = ({
  icon,
  title,
  value,
}: AdminDashboardCardProps) => {
  return (
    <div className="flex flex-col gap-3 p-3 rounded-[8px] max-w-[320px] w-full max-h-[160px] h-full bg-white text-black ">
      <div className="flex items-center justify-center w-10 h-10 bg-pink-500 text-white rounded-full">
        {icon}
      </div>
      <div className="text-[#58616C]">{title}</div>
      <div>{value}</div>
    </div>
  );
};
export default AdminDashboardCard;
