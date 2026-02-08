import React, { useState } from "react";
import { Container, Box, Snackbar, Alert } from "@mui/material";
import UserForm from "./components/UserForm/UserForm";
import {UserList} from "./components/UserList/UserList";
import "./App.css";
import { useEffect } from "react";
import { userAPI } from "./services/api";

const mapFormToUser = (data, id = null) => ({
  id: id ?? Date.now(),
  firstName: data.firstName,
  lastName: data.lastName,
  email: data.email,
  phone: data.phone,
});

function App() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showMessage = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };
  useEffect(() => {
    const loadUsers = async () => {
      const data = await userAPI.getAllUsers();
      setUsers(
        data.map((u) => {
          const [firstName = "", lastName = ""] = u.name.split(" ");
          return {
            id: u.id,
            firstName,
            lastName,
            email: u.email,
            phone: u.phone,
          };
        }),
      );
    };

    loadUsers();
  }, []);
  const handleDelete = (id) => {
    if (window.confirm("Delete user?")) {
      setUsers((prev) => prev.filter((u) => u.id !== id));
    }
  };

  // 🔥 ADD / UPDATE (FAKE CRUD)
  const handleSubmit = (data) => {
    if (editingUser) {
      setUsers((prev) =>
        prev.map((u) =>
          u.id === editingUser.id ? mapFormToUser(data, editingUser.id) : u,
        ),
      );
      showMessage("User updated successfully");
    } else {
      setUsers((prev) => [mapFormToUser(data), ...prev]);
      showMessage("User added successfully");
    }

    setEditingUser(null);
    setShowForm(false);
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setShowForm(true);
  };

  const handleAddNew = () => {
    setEditingUser(null);
    setShowForm(true);
  };

  return (
    <Container maxWidth="lg">
      <Box my={4}>
        <h1>User Management System</h1>
      </Box>

      {showForm ? (
        <>
          <UserForm
            user={editingUser}
            onSubmit={handleSubmit}
            isEditing={!!editingUser}
          />
          <button
            onClick={() => {
              setShowForm(false);
              setEditingUser(null);
            }}
          >
            ← Back
          </button>
        </>
      ) : (
        <UserList
          users={users}
          onEdit={handleEdit}
          onAddNew={handleAddNew}
          onDelete={handleDelete}
        />
      )}

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity} variant="filled">
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}

export default App;
