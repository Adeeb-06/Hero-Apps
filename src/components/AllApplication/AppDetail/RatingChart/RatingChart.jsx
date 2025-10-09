import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// const data = [
//   { rating: "5 star", count: 12000 },
//   { rating: "4 star", count: 8000 },
//   { rating: "3 star", count: 4000 },
//   { rating: "2 star", count: 2500 },
//   { rating: "1 star", count: 1500 },
// ];

export default function RatingChart({data}) {
  const data2 = [...data].reverse();
  return (
    <div className="h-[400px]  w-[100%]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          layout="vertical"
          data={data2}
          margin={{ top: 10, right: 0, left: 0, bottom: 10 }}
          
        >
          {/* <CartesianGrid strokeDasharray="3 3" /> */}
          <XAxis type="number" strokeWidth={0}/>
          <YAxis
            dataKey="name"
            type="category"
            tick={{ fontSize: 14 }}
            strokeWidth={0}
            // width={80}
          />
          <Tooltip />
          <Bar
            dataKey="count"
            fill="#ff8800"
            barSize={20}
            radius={[0, 6, 6, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
