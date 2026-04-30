import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Container from "@mui/material/Container";
import { Header } from "./components/header/header";
import { Analysis } from "./components/pages/analysis";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Header />
      <Container maxWidth="xl" sx={{ mt: 3 }}>
        <Routes>
          <Route path="/" element={<Analysis />} />
        </Routes>
      </Container>
    </BrowserRouter>
  );
};

export default App;
