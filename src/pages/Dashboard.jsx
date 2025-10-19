import Card from "../components/Card";
import LineChart from "../components/LineChart";
import PieChart from "../components/PieChart";

export default function Dashboard() {
  const data1 = [
    { x: "Jan", y: 25000 },
    { x: "Feb", y: 50223 },
    { x: "Mar", y: 51756 },
    { x: "Apr", y: 51572 },
    { x: "May", y: 75238 },
    { x: "June", y: 101184 },
    { x: "July", y: 100064 },
  ];
  const data2 = [
    { x: "YouTube", y: 23 },
    { x: "Twitter", y: 17 },
    { x: "FaceBook", y: 31 },
    { x: "Instagram", y: 29 },
  ];
  return (
    <div className="grid grid-cols-4 gap-[1em] max-[900px]:grid-cols-2 max-[400px]:grid-cols-1">
      <Card title={"Followers"} statistics={"125.6K"} />
      <Card title={"Engagement Rate"} statistics={"8.5%"} />
      <Card title={"Total Likes"} statistics={"1.2m"} />
      <Card title={"Posts this month"} statistics={"45"} />
      <div className="col-span-2 max-[400px]:col-span-1">
        <LineChart data={data1} title={"Followers Growth"} />
      </div>
      <div className="col-span-2 max-[400px]:col-span-1">
        <PieChart data={data2} title={"Engagement by Platform"} />
      </div>
    </div>
  );
}
