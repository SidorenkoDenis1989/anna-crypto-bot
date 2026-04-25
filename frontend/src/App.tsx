import React, { useState } from "react";
import {
  AppBar,
  Box,
  Container,
  CssBaseline,
  Tab,
  Tabs,
  ThemeProvider,
  Toolbar,
  Typography,
  createTheme,
} from "@mui/material";
import { CurrencyBitcoin } from "@mui/icons-material";
import { AnalysisPanel } from "./components/AnalysisPanel";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#f7931a" },
  },
});

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const TabPanel: React.FC<TabPanelProps> = ({ children, value, index }) => (
  <Box role="tabpanel" hidden={value !== index} mt={3}>
    {value === index && children}
  </Box>
);

const App: React.FC = () => {
  const [tab, setTab] = useState(0);

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <AppBar position="static">
        <Toolbar>
          <CurrencyBitcoin sx={{ mr: 1 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Anna Crypto Bot
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 3 }}>
        <Tabs value={tab} onChange={(_, v) => setTab(v)}>
          <Tab label="Entry Analysis" />
          <Tab label="Markets" />
        </Tabs>

        <TabPanel value={tab} index={0}>
          <AnalysisPanel />
        </TabPanel>

        <TabPanel value={tab} index={1}>
          <Typography color="text.secondary">
            Markets overview — coming soon
          </Typography>
        </TabPanel>
      </Container>
    </ThemeProvider>
  );
};

export default App;
