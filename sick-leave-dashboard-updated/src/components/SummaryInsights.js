import React from "react";
import { Alert } from "@mui/material";

const SummaryInsights = ({ data }) => {
  const noBalance = data.filter(d => parseFloat(d.balance) === 0);
  return (
    <Alert severity="info" style={{ marginTop: "1rem" }}>
      {noBalance.length} employee(s) have no sick leave left. Consider reaching out for support planning.
    </Alert>
  );
};

export default SummaryInsights;
