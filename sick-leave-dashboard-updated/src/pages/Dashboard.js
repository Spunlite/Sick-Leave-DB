import React, { useState } from "react";
import EmployeeTable from "../components/EmployeeTable";
import SummaryInsights from "../components/SummaryInsights";
import ExportButtons from "../components/ExportButtons";
import { Tabs, Tab } from "@mui/material";

import SPL_DATA from "../data/spl";
import WU_DATA from "../data/wu";

const Dashboard = () => {
  const [tab, setTab] = useState("spl");

  return (
    <div className="dashboard-container">
      <header>
        <h1>Sick Leave Dashboard</h1>
        <p>Select a report to view detailed usage insights</p>
      </header>

      <Tabs value={tab} onChange={(e, val) => setTab(val)}>
        <Tab label="SPL Dashboard" value="spl" />
        <Tab label="WU Dashboard" value="wu" />
      </Tabs>

      {tab === "spl" && (
        <>
          <EmployeeTable data={SPL_DATA} />
          <SummaryInsights data={SPL_DATA} />
          <ExportButtons data={SPL_DATA} label="SPL" />
        </>
      )}
      {tab === "wu" && (
        <>
          <EmployeeTable data={WU_DATA} />
          <SummaryInsights data={WU_DATA} />
          <ExportButtons data={WU_DATA} label="WU" />
        </>
      )}
    </div>
  );
};

export default Dashboard;
