type AdminDashboardCardProps = {
  id: number;
  icon: string;
  title: string;
  data: string;
  word: string;
};

const AdmainDashboardStatusCard = ({ icon, title, data , word }: AdminDashboardCardProps) => {
  return (
    <div className="text-white flex flex-col justify-between bg-gray-900 h-[120px] p-3 rounded-md ">
      <div className="flex items-center gap-2">
        <div className="bg-[var(--color-pink-secondry)] size-10 flex items-center justify-center rounded-full text-2xl">{icon}</div>
        <div className="text-xl">{title}</div>
      </div>

      <div className="text-left text-[var(--color-pink-primary)] text-xl pl-2.5">{data} {word}</div>
    </div>
  );
};
export default AdmainDashboardStatusCard;
