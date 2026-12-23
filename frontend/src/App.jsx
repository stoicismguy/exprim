import { useState } from "react";
import { Dashboard } from "@/pages/Dashboard";
export function App() {
  const [dataset, setDataset] = useState("task");
  const [revision, refresh] = useState(0);
  return (
    <Dashboard
      key={dataset + revision}
      dataset={dataset}
      onDataset={(value) => {
        setDataset(value);
        refresh((n) => n + 1);
      }}
    />
  );
}
