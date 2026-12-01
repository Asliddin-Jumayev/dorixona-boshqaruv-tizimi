import { useEffect, useContext } from "react";
import { NotificationContext } from "./NotificationProvider";
import { useLocation } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";
import { useLanguage } from "../Context/LanguageContext";

const generateId = () =>
  typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

const NotificationManager = () => {
  const { state: notifications, dispatch } = useContext(NotificationContext);
  const { user } = useAuth();
  const { language } = useLanguage();
  const isLoggedIn = Boolean(user);
  const location = useLocation();

  useEffect(() => {
    let intervalId;

    const checkLowStock = async () => {
      try {
        const response = await fetch("http://localhost:8000/medicationlist", {
          credentials: "include",
        });
        if (!response.ok) return;

        const medications = await response.json();
        const lowStockThreshold = 15;
        const lowStockItems = medications.filter((med) => med.quantity <= lowStockThreshold);

        lowStockItems.forEach((item) => {
          const notificationExists = notifications.some(
            (notification) =>
              notification.message.includes(item.name) && !notification.read
          );

          if (!notificationExists) {
            dispatch({
              type: "ADD_NOTIFICATION",
              payload: {
                id: generateId(),
                type: language === "uz" ? "Ogohlantirish" : "Warning",
                message:
                  language === "uz"
                    ? `${item.name} dorisi kam qoldi! Faqat ${item.quantity} dona qoldi.`
                    : `Low stock alert for ${item.name}! Only ${item.quantity} left.`,
                timestamp: Date.now(),
              },
            });
          }
        });
      } catch (error) {
        console.error("Error fetching medication list:", error);
      }
    };

    if (isLoggedIn && location.pathname !== "/notifications") {
      checkLowStock();
      intervalId = setInterval(checkLowStock, 60000);
    }

    return () => clearInterval(intervalId);
  }, [dispatch, isLoggedIn, location.pathname, notifications]);

  return null;
};

export default NotificationManager;
