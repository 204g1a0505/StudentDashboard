import React, { useState } from "react";
import { Tabs, Tab, Box, Button, Grid } from "@mui/material";
import Login from "./Login";
import StudentList from "./StudentList";
import StudentCard from "./StudentCard";
import InputField from "./InputField";
import CalendarView from "./CalendarView";

const StudentApp = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [students, setStudents] = useState([
  { id: 1, firstName: "John", lastName: "Doe", marks: 85, grade: "A", gender: "Male" },
  { id: 2, firstName: "Jane", lastName: "Smith", marks: 90, grade: "A", gender: "Female" },
  { id: 3, firstName: "Alice", lastName: "Brown", marks: 78, grade: "B", gender: "Female" },
  { id: 4, firstName: "Bob", lastName: "Johnson", marks: 92, grade: "A", gender: "Male" },
  { id: 5, firstName: "Charlie", lastName: "White", marks: 88, grade: "B", gender: "Male" },
  { id: 6, firstName: "David", lastName: "Black", marks: 76, grade: "C", gender: "Male" },
  { id: 7, firstName: "Ella", lastName: "Green", marks: 81, grade: "B", gender: "Female" },
  { id: 8, firstName: "Frank", lastName: "Adams", marks: 95, grade: "A", gender: "Male" },
  { id: 9, firstName: "Grace", lastName: "Wilson", marks: 89, grade: "B", gender: "Female" }
]);

  const [tabValue, setTabValue] = useState(0);
  const [newStudent, setNewStudent] = useState({ firstName: "", lastName: "", marks: "", grade: "A", gender: "Male" });
  const [editingStudent, setEditingStudent] = useState(null);
  const [teacher, setTeacher] = useState({ username: "Teacher123" });

  const handleLogin = (role) => {
    setLoggedIn(true);
    setUserRole(role);
  };

  const handleEditClick = (student) => {
    setEditingStudent(student);
    setNewStudent({
      firstName: student.firstName,
      lastName: student.lastName,
      marks: student.marks,
      grade: student.grade,
      gender: student.gender
    });
    setTabValue(1); // Switch to Manage Students tab
  };

  const handleAddOrEditStudent = () => {
    if (!newStudent.firstName || !newStudent.lastName || !newStudent.marks) {
      alert("All fields are required");
      return;
    }

    if (editingStudent) {
      setStudents(
        students.map((student) =>
          student.id === editingStudent.id ? { ...student, ...newStudent } : student
        )
      );
      setEditingStudent(null);
    } else {
      setStudents([...students, { ...newStudent, id: students.length + 1 }]);
    }

    setNewStudent({ firstName: "", lastName: "", marks: "", grade: "A", gender: "Male" });
  };

  const handleDeleteStudent = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  if (!loggedIn) return <Login onLogin={handleLogin} />;

  return (
    <Box>
      {userRole === "teacher" ? (
        <>
          <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
            <Tab label="Student List" />
            <Tab label="Manage Students" />
            <Tab label="Teacher Profile" />
          </Tabs>

          {tabValue === 0 && (
            <StudentList
              students={students}
              onEdit={handleEditClick}
              onDelete={handleDeleteStudent}
            />
          )}

          {tabValue === 1 && (
            <Box padding={2}>
              <h3>{editingStudent ? "Edit Student" : "Add Student"}</h3>
              <InputField
                type="text"
                label="First Name"
                value={newStudent.firstName}
                onChange={(e) => setNewStudent({ ...newStudent, firstName: e.target.value })}
              />
              <InputField
                type="text"
                label="Last Name"
                value={newStudent.lastName}
                onChange={(e) => setNewStudent({ ...newStudent, lastName: e.target.value })}
              />
              <InputField
                type="number"
                label="Marks"
                value={newStudent.marks}
                onChange={(e) => setNewStudent({ ...newStudent, marks: e.target.value })}
              />
              <InputField
                type="radio"
                label="Gender"
                options={["Male", "Female"]}
                value={newStudent.gender}
                onChange={(e) => setNewStudent({ ...newStudent, gender: e.target.value })}
              />
              <InputField
                type="dropdown"
                label="Grade"
                options={["A", "B", "C", "D", "F"]}
                value={newStudent.grade}
                onChange={(e) => setNewStudent({ ...newStudent, grade: e.target.value })}
              />
              <Button
                variant="contained"
                color="primary"
                onClick={handleAddOrEditStudent}
                style={{ marginTop: 10 }}
              >
                {editingStudent ? "Update Student" : "Add Student"}
              </Button>

              <Grid container spacing={2} padding={2} marginTop={2}>
                {students.map((student) => (
                  <StudentCard
                    key={student.id}
                    student={student}
                    onEdit={() => handleEditClick(student)}
                    onDelete={() => handleDeleteStudent(student.id)}
                  />
                ))}
              </Grid>
            </Box>
          )}

          {tabValue === 2 && (
            <Box padding={2}>
              <h3>Teacher Profile</h3>
              <InputField
                type="text"
                label="Username"
                value={teacher.username}
                onChange={(e) => setTeacher({ username: e.target.value })}
              />
            </Box>
          )}
        </>
      ) : (
        <Box padding={2}>
          <h2>Student Dashboard</h2>
          <StudentList students={students} />
          <CalendarView />
        </Box>
      )}
    </Box>
  );
};

export default StudentApp;
