import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Alert,
  Chip,
  Stack,
  Divider,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { useAuth, apiFetch } from "../Context/AuthContext";
import { useLanguage } from "../Context/LanguageContext";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [accounts, setAccounts] = useState([]);

  const navigate = useNavigate();
  const { login } = useAuth();
  const { t, language } = useLanguage();

  useEffect(() => {
    apiFetch("/auth/demo-accounts")
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (Array.isArray(data)) setAccounts(data);
      })
      .catch(() => {});
  }, []);

  const redirectByRole = (role) => {
    if (role === "Pharmacy Manager") navigate("/managerhome", { replace: true });
    else if (role === "Pharmacist") navigate("/pharmacisthome", { replace: true });
    else if (role === "Cashier") navigate("/cashierhome", { replace: true });
    else if (role === "Pharmacy Technician") navigate("/pharmtechhome", { replace: true });
    else navigate("/", { replace: true });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!username.includes("@")) {
      setError(t("invalidEmail"));
      return;
    }
    if (password.length < 6) {
      setError(t("shortPassword"));
      return;
    }

    setLoading(true);
    try {
      const userData = await login(username, password);
      redirectByRole(userData.user_type);
    } catch (err) {
      if (err.status === 423) {
        setError(t("accountLocked"));
      } else if (err.status === 401) {
        setError(t("loginFailed"));
      } else {
        setError(err.message || t("loginFailed"));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <Paper elevation={4} sx={{ p: 4, borderRadius: 3 }}>
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", mb: 3 }}>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: "50%",
              bgcolor: "primary.main",
              color: "primary.contrastText",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mb: 1.5,
            }}
          >
            <LockOutlinedIcon />
          </Box>
          <Typography variant="h5" fontWeight={700}>
            {t("welcomeBack")}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {t("loginSubtitle")}
          </Typography>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField
            label={t("email")}
            type="email"
            fullWidth
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <TextField
            label={t("password")}
            type="password"
            fullWidth
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button type="submit" variant="contained" size="large" disabled={loading} sx={{ py: 1.3 }}>
            {loading ? t("signingIn") : t("signIn")}
          </Button>
        </Box>

        {accounts.length > 0 && (
          <>
            <Divider sx={{ my: 3 }} />
            <Typography variant="caption" color="text.secondary" display="block" mb={1}>
              {language === "uz"
                ? "Mavjud faol akkauntlar (tanlash uchun bosing):"
                : "Active accounts (click to select email):"}
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {accounts.map((acc) => (
                <Chip
                  key={acc.id}
                  label={`${t(`roles.${acc.user_type}`) || acc.user_type}: ${acc.email}`}
                  variant="outlined"
                  clickable
                  size="small"
                  onClick={() => {
                    setUsername(acc.email);
                    setPassword("");
                  }}
                />
              ))}
            </Stack>
          </>
        )}
      </Paper>
    </Container>
  );
}

export default Login;
