import React from "react";
import { Button, Stack } from "@mui/material";

const downloadCSV = (data, filename) => {
  const headers = Object.keys(data[0]);
  const csv = [headers.join(",")].concat(
    data.map(row => headers.map(field => JSON.stringify(row[field] ?? "")).join(","))
  ).join("\n");

  const blob = new Blob([csv], { type: "text/csv" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const ExportButtons = ({ data, label }) => (
  <Stack direction="row" spacing={2} marginTop={2}>
    <Button variant="contained" onClick={() => downloadCSV(data, `${label}_report.csv`)}>Export CSV</Button>
    <Button variant="outlined" onClick={() => window.print()}>Export PDF</Button>
  </Stack>
);

export default ExportButtons;
