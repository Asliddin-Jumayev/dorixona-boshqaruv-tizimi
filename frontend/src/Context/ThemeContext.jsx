import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from "react";
import { ThemeProvider as MuiThemeProvider, createTheme, CssBaseline } from "@mui/material";

const ThemeContext = createContext();

export const ThemeModeProvider = ({ children }) => {
  const [mode, setMode] = useState(
    () => localStorage.getItem("pharmacy_theme") || "light"
  );

  useEffect(() => {
    localStorage.setItem("pharmacy_theme", mode);
    document.documentElement.setAttribute("data-theme", mode);
  }, [mode]);

  const toggleTheme = useCallback(() => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: {
            main: mode === "light" ? "#0d9488" : "#14b8a6",
            contrastText: "#ffffff",
          },
          secondary: {
            main: mode === "light" ? "#2563eb" : "#60a5fa",
          },
          background: {
            default: mode === "light" ? "#f8fafc" : "#0b1120",
            paper: mode === "light" ? "#ffffff" : "#111827",
          },
          text: {
            primary: mode === "light" ? "#0f172a" : "#f1f5f9",
            secondary: mode === "light" ? "#475569" : "#94a3b8",
          },
          divider: mode === "light" ? "rgba(15, 23, 42, 0.1)" : "rgba(148, 163, 184, 0.16)",
        },
        shape: {
          borderRadius: 10,
        },
        typography: {
          fontFamily: "'Inter', 'Roboto', sans-serif",
        },
        components: {
          MuiAppBar: {
            styleOverrides: {
              root: {
                backgroundColor: mode === "light" ? "#0f766e" : "#111827",
                color: "#f8fafc",
                borderBottom: mode === "dark" ? "1px solid rgba(148, 163, 184, 0.16)" : "none",
              },
            },
          },
          MuiButton: {
            styleOverrides: {
              root: {
                textTransform: "none",
                fontWeight: 600,
                borderRadius: 8,
              },
            },
          },
          MuiPaper: {
            styleOverrides: {
              root: {
                backgroundImage: "none",
                border: mode === "dark" ? "1px solid rgba(148, 163, 184, 0.14)" : "none",
              },
            },
          },
        },
      }),
    [mode]
  );

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
};

export const useThemeMode = () => useContext(ThemeContext);
