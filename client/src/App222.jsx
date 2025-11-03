import React, { useState, useEffect, useMemo } from "react";
import NewsTicker from "./NewsTicker";
import {
  Box,
  Grid ,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  CssBaseline,
  Switch,
  ThemeProvider,
  createTheme,
  Drawer,
  List,
  ListItem,
  ListItemText,
  IconButton,
} from "@mui/material";
import { brown } from "@mui/material/colors";
import { Routes, Route, Link, useNavigate, Navigate } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import Home from "./Home";
import Admin from "./Admin";
import Login from "./Login";
import Search from "./Search";
import logo from "./assets/logo.png";
import Mainpage from "./ReSearch"
import AdminAddNews from "./AdminAddNews";
import './App.css';



export default function App() {
  const [isAdmin, setIsAdmin] = useState(!!localStorage.getItem("token"));
  const [mode, setMode] = useState("light");
  const [openDrawer, setOpenDrawer] = useState(false);
  const navigate = useNavigate();

  // تضمين الخط داخل الصفحة
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @font-face {
        font-family: 'Cairo';
        src: url('') format('truetype');
      }
      body {
        font-family: 'Cairo', sans-serif;
      }
    `;
    document.head.appendChild(style);
  }, []);

  const theme = useMemo(
    () =>
      createTheme({
        direction: "rtl",
        palette: {
          mode,
          primary: { main: "#47aaebff" }, // جوزي
          secondary: { main: "#D7CCC8" },
          background: {
            default: mode === "light" ? "#f2f2f2" : "#1a1a1a",
          },
        },
        typography: {
          fontFamily: "Cairo, sans-serif",
        },
      }),
    [mode]
  );

  const logout = () => {
    localStorage.removeItem("token");
    setIsAdmin(false);
    navigate("/");
  };

  useEffect(() => setIsAdmin(!!localStorage.getItem("token")), []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppBar position="static" color="primary">
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <IconButton color="inherit" edge="start" onClick={() => setOpenDrawer(true)}>
            <MenuIcon />
          </IconButton>

          <img
            src={logo}
            alt="Logo"
            style={{
              height: 50,
              borderRadius: "50%",
              background: "#fff",
              padding: "4px",
            }}
          />

          <Switch
            checked={mode === "dark"}
            onChange={() => setMode(mode === "light" ? "dark" : "light")}
          />
        </Toolbar>
      </AppBar>

      {/* Drawer */}
      <Drawer anchor="right" open={openDrawer} onClose={() => setOpenDrawer(false)}>
        <List sx={{ width: 220, textAlign: "right", mt: 2 }}>
          <ListItem button component={Link} to="/" onClick={() => setOpenDrawer(false)}>
            <ListItemText primary="الرئيسية" />
          </ListItem>
          <ListItem button component={Link} to="/search" onClick={() => setOpenDrawer(false)}>
            <ListItemText primary="بحث" />
          </ListItem>
          {isAdmin ? (
            <>
              <ListItem button component={Link} to="/admin" onClick={() => setOpenDrawer(false)}>
                <ListItemText primary="لوحة الأدمن" />
              </ListItem>
              <ListItem
                button
                onClick={() => {
                  logout();
                  setOpenDrawer(false);
                }}
              >
                <ListItemText primary="تسجيل خروج" />
              </ListItem>
            </>
          ) : (
            <ListItem button component={Link} to="/login" onClick={() => setOpenDrawer(false)}>
              <ListItemText primary="تسجيل دخول" />
            </ListItem>
          )}
        </List>
      </Drawer>

      <Container sx={{ py: 4 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login onLogin={() => setIsAdmin(true)} />} />
          <Route
            path="/admin"
            element={isAdmin ? <Admin /> : <Navigate to="/login" />}
          />
         <Route path="/admin2" element={<AdminAddNews />} />

          <Route path="/search" element={<Search />} />
           <Route path="/ReSearch" element={<Mainpage />} />
           <Route path="/about" element={<Search />} />
        </Routes>
      </Container>
       {/* Footer */}
        <Box sx={{ backgroundColor: "#1976d2", color: "#fff", p: 3, mt: 4 }}>
          <Container>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Typography variant="h6">معلومات عنا</Typography>
                <Typography>نحن نقدم أفضل الخدمات التعليمية والبحثية.</Typography>
              </Grid>
              <Grid item xs={12} sm={6} sx={{ textAlign: { xs: "left", sm: "right" } }}>
                <Typography variant="h6">تواصل معنا</Typography>
                <Typography>البريد: info@example.com</Typography>
                <Typography>الهاتف: 123456789</Typography>
              </Grid>
            </Grid>
            <Typography sx={{ mt: 2, textAlign: "center" }}>
              &copy; 2025 جميع الحقوق محفوظة
            </Typography>
          </Container>
        </Box>
    </ThemeProvider>
  );
}
