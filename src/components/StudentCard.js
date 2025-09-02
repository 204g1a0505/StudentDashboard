import React from "react";
import { Card, Button, Box } from "@mui/material";

const StudentCard = ({ student, onEdit, onDelete }) => (
  <Card style={{ padding: 20 }}>
    <h3>
      {student.firstName} {student.lastName}
    </h3>
    <p>Marks: {student.marks}</p>
    <p>Grade: {student.grade}</p>
    {onEdit && onDelete && (
      <Box display="flex" justifyContent="space-between" marginTop={2}>
        <Button variant="contained" color="secondary" onClick={onDelete}>
          Delete
        </Button>
        <Button variant="contained" color="primary" onClick={onEdit}>
          Edit
        </Button>
      </Box>
    )}
  </Card>
);

export default StudentCard;

