import React, { useState } from "react";
import { Button, Card, TextField, Tabs, Tab, Grid, Box } from "@mui/material";

const defaultUsername = "admin";
const defaultPassword = "password";

const StudentApp = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [students, setStudents] = useState([
    { id: 1, firstName: "John", lastName: "Doe", marks: 85 },
    { id: 2, firstName: "Jane", lastName: "Smith", marks: 90 },
    { id: 3, firstName: "Alice", lastName: "Brown", marks: 78 },
    { id: 4, firstName: "Bob", lastName: "Johnson", marks: 92 },
    { id: 5, firstName: "Charlie", lastName: "White", marks: 88 },
    { id: 6, firstName: "David", lastName: "Black", marks: 76 },
    { id: 7, firstName: "Ella", lastName: "Green", marks: 81 },
    { id: 8, firstName: "Frank", lastName: "Adams", marks: 95 },
    { id: 9, firstName: "Grace", lastName: "Wilson", marks: 89 },
  ]);
  const [teacher, setTeacher] = useState({ username: "Teacher123" });
  const [newStudent, setNewStudent] = useState({ firstName: "", lastName: "", marks: "" });
  const [editingStudent, setEditingStudent] = useState(null);
  const [tabValue, setTabValue] = useState(0);

  const handleLogin = () => {
    if (username === defaultUsername && password === defaultPassword) {
      setLoggedIn(true);
    } else {
      alert("Invalid Credentials");
    }
  };

  const handleAddStudent = () => {
    if (!newStudent.firstName || !newStudent.lastName || !newStudent.marks) {
      alert("All fields are required");
      return;
    }
    if (students.some(student => student.firstName === newStudent.firstName && student.lastName === newStudent.lastName)) {
      alert("Student already exists");
      return;
    }
    setStudents([...students, { ...newStudent, id: students.length + 1 }]);
    setNewStudent({ firstName: "", lastName: "", marks: "" });
  };

  const handleDeleteStudent = (id) => {
    setStudents(students.filter(student => student.id !== id));
  };

  const handleEditStudent = (student) => {
    setEditingStudent(student);
    setNewStudent(student);
  };

  const handleUpdateStudent = () => {
    setStudents(students.map(student => student.id === editingStudent.id ? newStudent : student));
    setEditingStudent(null);
    setNewStudent({ firstName: "", lastName: "", marks: "" });
  };

  if (!loggedIn) {
    return (
     
      <Card style={{ width: 300, margin: "100px auto", padding: 20 }}>
         <h4 style={{textAlign:'center'}}>LOGIN DETAILS</h4>
        <TextField fullWidth label="Username" onChange={(e) => setUsername(e.target.value)} margin="normal" />
        <TextField fullWidth label="Password" type="password" onChange={(e) => setPassword(e.target.value)} margin="normal" />
        <Button variant="contained" color="primary" fullWidth onClick={handleLogin}>Login</Button>
      </Card>
    );
  }

  return (
    <Box>
      <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
        <Tab label="Student List" />
        <Tab label="Manage Students" />
        <Tab label="Teacher Profile" />
      </Tabs>
      {tabValue === 0 && (
        <Grid container spacing={2} padding={2}>
          {students.map((student) => (
            <Grid item xs={4} key={student.id}>
              <Card style={{ padding: 16 }}>
                <h3>{student.firstName} {student.lastName}</h3>
                <p>Marks: {student.marks}</p>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
      {tabValue === 1 && (
        <Box padding={2}>
          <TextField label="First Name" fullWidth value={newStudent.firstName} onChange={(e) => setNewStudent({ ...newStudent, firstName: e.target.value })} margin="normal" />
          <TextField label="Last Name" fullWidth value={newStudent.lastName} onChange={(e) => setNewStudent({ ...newStudent, lastName: e.target.value })} margin="normal" />
          <TextField label="Marks" type="number" fullWidth value={newStudent.marks} onChange={(e) => setNewStudent({ ...newStudent, marks: e.target.value })} margin="normal" />
          {editingStudent ? (
            <Button variant="contained" color="primary" onClick={handleUpdateStudent} style={{ marginTop: 10 }}>Update Student</Button>
          ) : (
            <Button variant="contained" color="primary" onClick={handleAddStudent} style={{ marginTop: 10 }}>Add Student</Button>
          )}
          <Grid container spacing={2} padding={2} marginTop={2}>
            {students.map((student) => (
              <Grid item xs={4} key={student.id}>
                <Card style={{ padding: 16 }}>
                  <h3>{student.firstName} {student.lastName}</h3>
                  <p>Marks: {student.marks}</p>
                  <Box display="flex" justifyContent="space-between" marginTop={2}>
                    <Button variant="contained" color="secondary" onClick={() => handleDeleteStudent(student.id)}>Delete</Button>
                    <Button variant="contained" color="primary" onClick={() => handleEditStudent(student)}>Edit</Button>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
      {tabValue === 2 && (
        <Box padding={2}>
          <TextField label="Username" fullWidth value={teacher.username} onChange={(e) => setTeacher({ username: e.target.value })} margin="normal" />
          <Button variant="contained" color="primary" style={{ marginTop: 10 }}>Update</Button>
        </Box>
      )}
    </Box>
  );
};
export default StudentApp;