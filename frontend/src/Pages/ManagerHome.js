import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Typography,
  Grid,
  Paper,
  Box,
  Button,
  Alert,
  List,
  ListItem,
  ListItemText,
  Chip,
  Stack,
} from "@mui/material";
import MedicationIcon from "@mui/icons-material/Medication";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import EventBusyIcon from "@mui/icons-material/EventBusy";
import PeopleIcon from "@mui/icons-material/People";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import AddEditPrescriptionModal from "../Components/AddEditPrescriptionModal";
import { useLanguage } from "../Context/LanguageContext";
import { apiFetch } from "../Context/AuthContext";

function ManagerHome() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [summary, setSummary] = useState(null);
  const [isEditOpen, setIsEditOpen] = useState(false);

  useEffect(() => {
    apiFetch("/dashboard/summary")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setSummary(data);
      })
      .catch(console.error);
  }, []);

  const addPrescription = async (data) => {
    await apiFetch("/prescription", {
      method: "POST",
      body: JSON.stringify(data),
    });
  };

  const stats = [
    { label: t("totalMedications"), value: summary?.total_medications ?? "—", icon: <MedicationIcon color="primary" /> },
    { label: t("lowStock"), value: summary?.low_stock_count ?? "—", icon: <WarningAmberIcon color="warning" /> },
    { label: t("expiringSoon"), value: summary?.expiring_soon_count ?? "—", icon: <EventBusyIcon color="error" /> },
    { label: t("totalPatients"), value: summary?.total_patients ?? "—", icon: <PeopleIcon color="info" /> },
    { label: t("pendingPrescriptions"), value: summary?.pending_prescriptions ?? "—", icon: <ReceiptLongIcon color="secondary" /> },
    { label: t("totalSales"), value: summary ? `$${summary.total_revenue}` : "—", icon: <AttachMoneyIcon color="success" /> },
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        {t("managerDashboard")}
      </Typography>

      <Grid container spacing={2.5} sx={{ mb: 4 }}>
        {stats.map((s) => (
          <Grid item xs={12} sm={6} md={4} key={s.label}>
            <Paper elevation={2} sx={{ p: 2.5, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  {s.label}
                </Typography>
                <Typography variant="h4" fontWeight={700}>
                  {s.value}
                </Typography>
              </Box>
              {s.icon}
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Paper elevation={2} sx={{ p: 3, mb: 4 }}>
        <Typography variant="h6" fontWeight={700} mb={2}>
          {t("quickActions")}
        </Typography>
        <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap>
          <Button variant="contained" onClick={() => setIsEditOpen(true)}>
            + {t("prescriptions")}
          </Button>
          <Button variant="outlined" onClick={() => navigate("/viewofmedications")}>
            {t("medications")}
          </Button>
          <Button variant="outlined" onClick={() => navigate("/viewofpatients")}>
            {t("patients")}
          </Button>
          <Button variant="outlined" onClick={() => navigate("/viewofusers")}>
            {t("users")}
          </Button>
          <Button variant="outlined" onClick={() => navigate("/inventorychanges")}>
            {t("inventoryChanges")}
          </Button>
          <Button variant="outlined" onClick={() => navigate("/viewoflockedaccounts")}>
            {t("lockedAccounts")}
          </Button>
          <Button variant="outlined" onClick={() => navigate("/useractivities")}>
            {t("userActivities")}
          </Button>
          <Button variant="contained" color="secondary" onClick={() => navigate("/checkout")}>
            {t("checkout")}
          </Button>
        </Stack>
      </Paper>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={700} mb={1}>
              {t("lowStockAlerts")}
            </Typography>
            {summary?.low_stock_items?.length ? (
              <List dense>
                {summary.low_stock_items.map((item) => (
                  <ListItem
                    key={item.id}
                    secondaryAction={<Chip label={`${item.quantity}`} color="warning" size="small" />}
                  >
                    <ListItemText primary={`${item.name} (${item.dosage})`} />
                  </ListItem>
                ))}
              </List>
            ) : (
              <Alert severity="success">{t("noAlerts")}</Alert>
            )}
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={700} mb={1}>
              {t("expiringSoonAlerts")}
            </Typography>
            {summary?.expiring_soon_items?.length ? (
              <List dense>
                {summary.expiring_soon_items.map((item) => (
                  <ListItem
                    key={item.id}
                    secondaryAction={<Chip label={item.expiration_date} color="error" size="small" />}
                  >
                    <ListItemText primary={`${item.name} (${item.dosage})`} />
                  </ListItem>
                ))}
              </List>
            ) : (
              <Alert severity="success">{t("noAlerts")}</Alert>
            )}
          </Paper>
        </Grid>
      </Grid>

      <AddEditPrescriptionModal
        open={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        onSave={addPrescription}
      />
    </Container>
  );
}

export default ManagerHome;
