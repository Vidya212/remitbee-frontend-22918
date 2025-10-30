import React from "react";
import { TextField, FormControl, InputLabel, Select, MenuItem, Box, CircularProgress } from "@mui/material";

export default function SearchBar({
  searchTerm,
  setSearchTerm,
  searchLoading,
  sortOption,
  setSortOption
}) {
  return (
    <Box className="search-row" sx={{ width: "100%", maxWidth: 1100, mx: "auto" }}>
      <TextField
        label="Search by name"
        variant="outlined"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        size="medium"
        sx={{ flex: "1 1 520px", backgroundColor: "#fff" }}
        InputLabelProps={{ style: { color: "#111", fontWeight: 600 } }}
        InputProps={{
          endAdornment: searchLoading ? <CircularProgress size={18} /> : null
        }}
      />

      <FormControl sx={{ width: 200, backgroundColor: "#fff" }} size="medium" className="sort-control">
        <InputLabel id="sort-label" sx={{ fontWeight: 600, color: "#111" }}>Sort by</InputLabel>
        <Select
          labelId="sort-label"
          label="Sort by"
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
        >
          <MenuItem value="none">None</MenuItem>
          <MenuItem value="name-asc">Name: A → Z</MenuItem>
          <MenuItem value="name-desc">Name: Z → A</MenuItem>
          <MenuItem value="company-asc">Company: A → Z</MenuItem>
          <MenuItem value="company-desc">Company: Z → A</MenuItem>
          <MenuItem value="city-asc">City: A → Z</MenuItem>
          <MenuItem value="city-desc">City: Z → A</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}
