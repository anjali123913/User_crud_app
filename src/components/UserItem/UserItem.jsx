import React from "react";
import {
  TableRow,
  TableCell,
  IconButton,
  Chip,
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import "./UserItem.css";

const UserItem = ({ user, onEdit, onDelete }) => {
  return (
    <TableRow hover>
      <TableCell>{user.id}</TableCell>
      <TableCell>
        <Chip
          label={user.firstName}
          color="primary"
          variant="outlined"
          size="small"
        />
      </TableCell>
      <TableCell>{user.lastName}</TableCell>
      <TableCell>{user.phone}</TableCell>
      <TableCell>
        <a href={`mailto:${user.email}`}>{user.email}</a>
      </TableCell>
      <TableCell>
        <IconButton onClick={() => onEdit(user)} color="primary">
          <Edit />
        </IconButton>
        <IconButton onClick={() => onDelete(user.id)} color="error">
          <Delete />
        </IconButton>
      </TableCell>
    </TableRow>
  );
};

export default UserItem;
