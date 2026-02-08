import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  Box,
  TextField,
  Button,
  Grid,
  Paper,
  Typography,
} from "@mui/material";
import { formFields } from "../../config/formConfig";
import "./UserForm.css";

const UserForm = ({ user, onSubmit, isEditing }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: user || {},
  });

  useEffect(() => {
    if (user) reset(user);
  }, [user, reset]);

  const handleFormSubmit = (data) => {
    onSubmit(data);
    if (!isEditing) reset();
  };

  return (
    <Paper elevation={3} className="user-form-container">
      <Typography variant="h5" gutterBottom>
        {isEditing ? "Edit User" : "Add New User"}
      </Typography>

      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <Grid container spacing={3}>
          {formFields.map((field) => (
            <Grid item xs={12} sm={6} key={field.id}>
              <TextField
                fullWidth
                label={field.label}
                {...register(field.id, field.validation)}
                error={!!errors[field.id]}
                helperText={errors[field.id]?.message}
              />
            </Grid>
          ))}
        </Grid>

        <Box mt={3} display="flex" gap={2}>
          <Button type="submit" variant="contained">
            {isEditing ? "Update User" : "Add User"}
          </Button>
          <Button variant="outlined" onClick={() => reset()}>
            Reset
          </Button>
        </Box>
      </form>
    </Paper>
  );
};

export default UserForm;
