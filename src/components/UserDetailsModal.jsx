import React from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography, Stack, Avatar, Box } from "@mui/material";

export default function UserDetailsModal({ open, onClose, user }) {
  if (!user) return null;

  const initials = user.name.split(" ").map(n => n[0]).slice(0,2).join("").toUpperCase();

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Stack direction="row" spacing={2} alignItems="center">
          <Avatar sx={{ bgcolor: "#1976d2" }}>{initials}</Avatar>
          <Box>
            <Typography variant="h6" sx={{fontWeight:700}}>{user.name}</Typography>
            <Typography variant="body2" color="text.secondary">@{user.username} • {user.company?.name}</Typography>
          </Box>
        </Stack>
      </DialogTitle>

      <DialogContent dividers>
        <Typography variant="body2" sx={{mb:1}}><strong>Email:</strong> {user.email}</Typography>
        <Typography variant="body2" sx={{mb:1}}><strong>Phone:</strong> {user.phone}</Typography>
        <Typography variant="body2" sx={{mb:1}}><strong>Website:</strong> {user.website}</Typography>
        <Typography variant="body2" sx={{mb:1}}><strong>Address:</strong> {user.address?.suite}, {user.address?.street}, {user.address?.city} ({user.address?.zipcode})</Typography>
        <Typography variant="body2" color="text.secondary" sx={{mt:1}}><strong>Geo:</strong> {user.address?.geo?.lat}, {user.address?.geo?.lng}</Typography>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} size="small">Close</Button>
      </DialogActions>
    </Dialog>
  );
}
