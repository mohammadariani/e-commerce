import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";


const data = [
  { month: "فروردین", sale: 3 },
  { month: "اردیبهشت", sale: 1 },
  { month: "خرداد", sale: 2 },
  { month: "تیر", sale: 4 },
  { month: "مرداد", sale: 1 },
];
const dataMax = Math.max(...data.map((item) => item.sale));
const REchartAdminDashbord = () => {


  return (
    <>
        <div className="w-full  rounded-2xl p-6 max-w-[1500px] mx-auto h-[520px]">
          <h3 className="text-secondary-light mb-4 text-lg  font-bold text-right dark:text-[var(--color-secondary-dark)]">
            نمودار فروش
          </h3>
          <div className="w-full h-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid
                  vertical={false}
                  stroke="var(--color-gray)"
                  strokeDasharray=""
                />

                <XAxis dataKey="month" />
                <YAxis
                  tickMargin={15}
                  domain={[0, dataMax + 1]}
                  ticks={[...Array(dataMax + 2).keys()]}
                  orientation="right"
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip
                  contentStyle={{ backgroundColor: "var(--color-gray)", color: "var(--color-gray-dark)" }}
                  cursor={{ fill: "rgba(233,30,99,0.1)" }}
                />
                <Bar
                  dataKey="sale"
                  fill="var(--color-pink-primary)"
                  radius={[8, 8, 0, 0]}
                  barSize={140}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-secondary-light mt-4 text-lg font-bold text-center  dark:text-[var(--color-secondary-dark)">
           ماه
          </p>
        </div>
    </>
  );
};

export default REchartAdminDashbord;
