import React from "react";

const EmployeeDetailCard = ({ data }) => (
  <div>
    <p><strong>Name:</strong> {data.name}</p>
    <p><strong>Used:</strong> {data.used}</p>
    <p><strong>Balance:</strong> {data.balance}</p>
    <p><strong>% Used:</strong> {data.pctUsed}</p>
    <p><strong>Next Allocation:</strong> {data.nextAlloc}</p>
    <p><strong>AL for Sick:</strong> {data.alForSick}</p>
    <p><strong>SLWOP:</strong> {data.slwop}</p>
    <p><strong>Total Used:</strong> {data.totalUsed}</p>
    <p><strong>Timeframe:</strong> {data.timeframe}</p>
    <p><strong>Rate:</strong> {data.rate}</p>
    <p><strong>AL Balance:</strong> {data.alBalance}</p>
    <p><strong>Comment:</strong> {data.comment}</p>
  </div>
);

export default EmployeeDetailCard;
