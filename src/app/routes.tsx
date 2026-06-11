import { createBrowserRouter } from "react-router";
import Root from "./components/Root";
import Dashboard from "./components/Dashboard";
import FieldMonitoring from "./components/FieldMonitoring";
import HarvestSchedule from "./components/HarvestSchedule";
import HarvestPrediction from "./components/HarvestPrediction";
import FertilizerCalculator from "./components/FertilizerCalculator";
import NotFound from "./components/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Dashboard },
      { path: "monitoring", Component: FieldMonitoring },
      { path: "jadwal", Component: HarvestSchedule },
      { path: "prediksi", Component: HarvestPrediction },
      { path: "pupuk", Component: FertilizerCalculator },
      { path: "*", Component: NotFound },
    ],
  },
]);
