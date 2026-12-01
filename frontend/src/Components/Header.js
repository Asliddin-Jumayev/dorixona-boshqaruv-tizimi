import React, { useContext, useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Badge,
  Tooltip,
  Chip,
} from "@mui/material";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import NotificationsIcon from "@mui/icons-material/Notifications";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import LogoutIcon from "@mui/icons-material/Logout";
import LocalPharmacyIcon from "@mui/icons-material/LocalPharmacy";
import TranslateIcon from "@mui/icons-material/Translate";
import { NotificationContext } from "./NotificationProvider";
import { useAuth } from "../Context/AuthContext";
import { useLanguage } from "../Context/LanguageContext";
import { useThemeMode } from "../Context/ThemeContext";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const { language, toggleLanguage, t } = useLanguage();
  const { mode, toggleTheme } = useThemeMode();
  const { state: notifications, dispatch } = useContext(NotificationContext);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const unread = notifications.filter((n) => !n.read).length;
    setUnreadCount(unread);
    if (location.pathname === "/notifications" && unread > 0) {
      dispatch({ type: "MARK_ALL_AS_READ" });
    }
  }, [notifications, location.pathname, dispatch]);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const role = user?.user_type;

  return (
    <AppBar position="sticky" elevation={2}>
      <Toolbar sx={{ flexWrap: "wrap", gap: 1 }}>
        <Box
          component={Link}
          to="/"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            textDecoration: "none",
            color: "inherit",
            mr: 2,
          }}
        >
          <LocalPharmacyIcon />
          <Typography variant="h6" fontWeight={700} noWrap>
            {t("appTitle")}
          </Typography>
        </Box>

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, flexGrow: 1, alignItems: "center" }}>
          {location.pathname !== "/" && (
            <Button color="inherit" component={Link} to="/" size="small">
              {t("home")}
            </Button>
          )}

          {role === "Pharmacy Manager" && (
            <>
              <Button color="inherit" component={Link} to="/managerhome" size="small">
                {t("managerDashboard")}
              </Button>
              <Button color="inherit" component={Link} to="/viewofusers" size="small">
                {t("users")}
              </Button>
              <Button color="inherit" component={Link} to="/viewofmedications" size="small">
                {t("medications")}
              </Button>
              <Button color="inherit" component={Link} to="/viewofpatients" size="small">
                {t("patients")}
              </Button>
              <Button color="inherit" component={Link} to="/useractivities" size="small">
                {t("userActivities")}
              </Button>
            </>
          )}

          {role === "Pharmacist" && (
            <>
              <Button color="inherit" component={Link} to="/pharmacisthome" size="small">
                {t("pharmacistDashboard")}
              </Button>
              <Button color="inherit" component={Link} to="/viewofpatients" size="small">
                {t("patients")}
              </Button>
              <Button color="inherit" component={Link} to="/viewofmedications" size="small">
                {t("medications")}
              </Button>
              <Button color="inherit" component={Link} to="/viewofusers" size="small">
                {t("users")}
              </Button>
              <Button color="inherit" component={Link} to="/prescriptionstofill" size="small">
                {t("fillPrescriptions")}
              </Button>
            </>
          )}

          {role === "Pharmacy Technician" && (
            <>
              <Button color="inherit" component={Link} to="/pharmtechhome" size="small">
                {t("pharmTechDashboard")}
              </Button>
              <Button color="inherit" component={Link} to="/viewofmedications" size="small">
                {t("medications")}
              </Button>
            </>
          )}

          {role === "Cashier" && (
            <>
              <Button color="inherit" component={Link} to="/cashierhome" size="small">
                {t("cashierDashboard")}
              </Button>
              <Button color="inherit" component={Link} to="/viewofpatients" size="small">
                {t("patients")}
              </Button>
            </>
          )}
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          {user && (
            <Chip
              label={t(`roles.${role}`) || role}
              size="small"
              sx={{ bgcolor: "rgba(255,255,255,0.18)", color: "inherit", fontWeight: 600 }}
            />
          )}

          {user && (
            <>
              <Tooltip title={t("notifications")}>
                <IconButton color="inherit" component={Link} to="/notifications">
                  <Badge badgeContent={unreadCount} color="error">
                    <NotificationsIcon />
                  </Badge>
                </IconButton>
              </Tooltip>
              <Tooltip title={t("checkout")}>
                <IconButton color="inherit" component={Link} to="/checkout">
                  <ShoppingCartIcon />
                </IconButton>
              </Tooltip>
            </>
          )}

          <Tooltip title={t("language")}>
            <Button
              color="inherit"
              size="small"
              onClick={toggleLanguage}
              startIcon={<TranslateIcon />}
              sx={{ fontWeight: 700, minWidth: 64 }}
            >
              {language.toUpperCase()}
            </Button>
          </Tooltip>

          <Tooltip title={mode === "light" ? t("darkMode") : t("lightMode")}>
            <IconButton color="inherit" onClick={toggleTheme}>
              {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
            </IconButton>
          </Tooltip>

          {user ? (
            <Button
              color="inherit"
              size="small"
              onClick={handleLogout}
              startIcon={<LogoutIcon />}
              sx={{ border: "1px solid rgba(255,255,255,0.4)" }}
            >
              {t("logout")}
            </Button>
          ) : (
            location.pathname !== "/login" && (
              <Button
                color="inherit"
                size="small"
                component={Link}
                to="/login"
                sx={{ border: "1px solid rgba(255,255,255,0.4)" }}
              >
                {t("login")}
              </Button>
            )
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
