import React from "react";
import AppBar from "@mui/material/AppBar";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

export const Header: React.FC = () => {
  return (
    <AppBar position="static">
      <Container maxWidth="xl" sx={{ my: 2 }}>
        <Typography variant="h5">Anna Crypto Bot</Typography>
      </Container>
    </AppBar>
  );
};
