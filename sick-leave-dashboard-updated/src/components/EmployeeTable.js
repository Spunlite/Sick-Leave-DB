import React, { useState } from "react";
import { Dialog, DialogTitle, DialogContent, TextField, Table, TableBody, TableRow, TableCell, TableHead } from "@mui/material";
import EmployeeDetailCard from "./EmployeeDetailCard";

const EmployeeTable = ({ data }) => {
  const [filter, setFilter] = useState("");
  const [selected, setSelected] = useState(null);
  const filtered = data.filter(d => d.name.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div>
      <TextField
        label="Search Employee"
        variant="outlined"
        size="small"
        fullWidth
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        style={{ marginBottom: "1rem" }}
      />

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Used</TableCell>
            <TableCell>Balance</TableCell>
            <TableCell>% Used</TableCell>
            <TableCell>Next Allocation</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {filtered.map((row, index) => (
            <TableRow key={index} hover onClick={() => setSelected(row)}>
              <TableCell>{row.name}</TableCell>
              <TableCell>{row.used}</TableCell>
              <TableCell>{row.balance}</TableCell>
              <TableCell>{row.pctUsed}</TableCell>
              <TableCell>{row.nextAlloc}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {selected && (
        <Dialog open={true} onClose={() => setSelected(null)} fullWidth>
          <DialogTitle>{selected.name}</DialogTitle>
          <DialogContent>
            <EmployeeDetailCard data={selected} />
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

export default EmployeeTable;
