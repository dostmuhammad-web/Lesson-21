import { BarChart } from "@mui/x-charts/BarChart";
import  "./Components/Navbar";
import "./App.css";
import Combining from "./Components/Navbar";
import ColorSwitch from "./Components/Banner"

function App() {
  return (
    <div>
      <BarChart
        xAxis={[
          {
            id: "barCategories",
            data: ["bar A", "bar B", "bar C","bar O","bar H","bar L","bar T","bar Y","bar D", "bar K" ],
            height: 28,
          },
        ]}
        series={[
          {
            data: [5, 5, 5,5,5,10,20,30,40,50],
          },
        ]}
        height={300}
      />

      <Combining />
      <ColorSwitch/>

      </div>
  );
}

export default App;
