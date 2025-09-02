import React from "react";
import { Grid } from "@mui/material";
import StudentCard from "./StudentCard";

const StudentList = ({ students, onEdit, onDelete }) => (
  <Grid container spacing={2} padding={4}>
    {students.map((student) => (
      <Grid item xs={4} key={student.id}>
        <StudentCard
          student={student}
          onEdit={onEdit ? () => onEdit(student) : undefined}
          onDelete={onDelete ? () => onDelete(student.id) : undefined}
        />
      </Grid>
    ))}
  </Grid>
);

export default StudentList;

