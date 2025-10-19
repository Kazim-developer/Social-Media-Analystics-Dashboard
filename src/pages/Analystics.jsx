import LineChart from "../components/LineChart";
import PieChart from "../components/PieChart";
import BarChart from "../components/BarChart";
export default function Analystics() {
  const data1 = [
    { x: "Jan", y: 18 },
    { x: "Feb", y: 21 },
    { x: "Mar", y: 25 },
    { x: "Apr", y: 23 },
    { x: "May", y: 27 },
    { x: "June", y: 25 },
    { x: "July", y: 32 },
  ];
  const data2 = [
    { x: "Google", y: 23 },
    { x: "Twitter", y: 17 },
    { x: "Facebook", y: 31 },
  ];
  return (
    <div>
      <LineChart data={data1} title={"Visitors"} />
      <br />
      <PieChart data={data2} title={"Traffic Sources"} />
      <br />
      <BarChart
        months={data1.reduce((acc, d) => {
          acc.push(d.x);
          return acc;
        }, [])}
        views={data1.reduce((acc, d) => {
          acc.push(d.y);
          return acc;
        }, [])}
        data={data1}
        title={"Views"}
      />
    </div>
  );
}
