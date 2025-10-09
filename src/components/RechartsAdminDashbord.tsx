import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
const data = [
  { name: 1, uv: 40, pv: 2400, amt: 2400 },
  { name: 2, uv: 300, pv: 1398, amt: 2210 },
  { name: 3, uv: 200, pv: 9800, amt: 2290 },
  { name: 4, uv: 278, pv: 3908, amt: 2000 },
  { name: 5, uv: 189, pv: 4800, amt: 2181 },
  { name: 6, uv: 189, pv: 4800, amt: 2181 },
  { name: 7, uv: 390, pv: 4800, amt: 2181 },
];
const REchartAdminDashbord = () => {
  return (
    <BarChart width={1604} height={550} data={data}>
      <XAxis dataKey="name" stroke="#8884d8" />
      <YAxis />
      <Tooltip />
      <CartesianGrid stroke="#fff" strokeDasharray="5 5" />
      <Bar dataKey="uv" fill="#DB2777" barSize={30} />
    </BarChart>
  );
};

export default REchartAdminDashbord;
