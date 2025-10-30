import React from "react";
import { Grid, Box, Typography } from "@mui/material";
import UserCard from "./UserCard";

/**
 * UserGrid - arranges UserCard components in a responsive grid
 * Props:
 *  - users: array of user objects
 *  - onCardClick: function(user) to open modal
 */
export default function UserGrid({ users, onCardClick }) {
  if (!users || users.length === 0) {
    return (
      <Box sx={{ mt: 6, textAlign: "center" }}>
        <Typography variant="body1" color="text.secondary">
          No users found.
        </Typography>
      </Box>
    );
  }

  return (
    <Grid container spacing={3} className="cards-grid">
      {users.map((u) => (
        <Grid item key={u.id} xs={12} sm={6} md={4}>
          <UserCard user={u} onClick={onCardClick} />
        </Grid>
      ))}
    </Grid>
  );
}
