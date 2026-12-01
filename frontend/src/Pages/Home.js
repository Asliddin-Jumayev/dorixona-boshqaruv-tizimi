import React from "react";
import { useNavigate } from "react-router-dom";
import { Container, Paper, Typography, Button } from "@mui/material";
import LocalPharmacyIcon from "@mui/icons-material/LocalPharmacy";
import { useAuth } from "../Context/AuthContext";
import { useLanguage } from "../Context/LanguageContext";

const HomePage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t, language } = useLanguage();

  const handleActionClick = () => {
    if (!user) {
      navigate("/login");
      return;
    }
    const role = user.user_type;
    if (role === "Pharmacy Manager") navigate("/managerhome");
    else if (role === "Pharmacist") navigate("/pharmacisthome");
    else if (role === "Cashier") navigate("/cashierhome");
    else if (role === "Pharmacy Technician") navigate("/pharmtechhome");
    else navigate("/login");
  };

  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Paper elevation={3} sx={{ p: { xs: 3, md: 6 }, textAlign: "center", borderRadius: 3 }}>
        <LocalPharmacyIcon color="primary" sx={{ fontSize: 64, mb: 1 }} />
        <Typography variant="h3" fontWeight={800} gutterBottom>
          {t("appTitle")}
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 620, mx: "auto", mb: 4 }}>
          {language === "uz"
            ? "Dorixona zaxirasi, retseptlar, bemorlar va kassa (POS) savdolarini yagona xavfsiz tizimda boshqaring."
            : "Manage pharmacy inventory, prescriptions, patients, and point-of-sale transactions in one secure platform."}
        </Typography>

        <Button variant="contained" size="large" onClick={handleActionClick} sx={{ px: 5, py: 1.5 }}>
          {user ? t("dashboard") : t("login")}
        </Button>
      </Paper>
    </Container>
  );
};

export default HomePage;
