# 💊 Dorixona Boshqaruv Tizimi (Pharmacy Management System)

![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/Frontend-React%2018%20%2B%20MUI-0d9488?style=for-the-badge&logo=react&logoColor=white)
![SQLite](https://img.shields.io/badge/Database-SQLite-0f766e?style=for-the-badge&logo=sqlite&logoColor=white)
![Auth](https://img.shields.io/badge/Auth-HttpOnly%20Cookie-14b8a6?style=for-the-badge)

**FastAPI + React (Material-UI) + SQLite** asosida yaratilgan zamonaviy dorixona boshqaruvi, ombor nazorati va kassa (**POS**) tizimi.

---

## ✨ Asosiy imkoniyatlar

| Bo‘lim | Tavsif |
| :--- | :--- |
| 🔐 **Cookie-Session Avtorizatsiya** | `HttpOnly`, `SameSite=Lax` cookie (`pharmacy_session`, 5 daqiqalik sessiya) orqali xavfsiz kirish va chiqish (`/auth/login`, `/auth/logout`, `/auth/me`). |
| 🌐 **Ikki tilli interfeys (`UZ / EN`)** | Yuqori paneldan bir bosishda **O‘zbekcha** va **Inglizcha** tillariga o‘tish (`localStorage` da saqlanadi). |
| 🌗 **Kunduzgi va Tungi rejim (`Light / Dark`)** | Material-UI asosidagi zamonaviy **Teal + Slate** ranglar palitrasi bilan qulay kunduzgi va tungi mavzular. |
| 📊 **Menejer Boshqaruv Paneli** | Jami dorilar, kam qolgan (`≤ 15`), muddati yaqinlashgan (`≤ 30 kun`), bemorlar, retseptlar va savdo statistikasi. |
| 💊 **Dorilar ombori va PDF hisobot** | Dorilarni qo‘shish/tahrirlash/o‘chirish, zaxirani to‘ldirish, muddati va kam qoldiq ogohlantirishlari hamda PDF ombor/moliyaviy hisobotlar. |
| 🧾 **Retseptlar va Bemorlar** | Bemorlar kartasi, sug‘urta ma'lumotlari, retsept kiritish va farmatsevt tomonidan rasmiylashtirish. |
| 🛒 **Kassa (POS)** | Savatga dori qo‘shish, naqd/karta to‘lovi va tranzaksiyalarni qayd etish. |
| 📜 **Audit va Xavfsizlik** | Foydalanuvchi harakatlari jurnali, ombor o‘zgarishlari tarixi va bloklangan akkauntlarni boshqarish. |

---

## 👥 Foydalanuvchi rollari (RBAC)

| Rol | Ruxsat etilgan imkoniyatlar |
| :--- | :--- |
| **Dorixona menejeri** (`Pharmacy Manager`) | Xodimlarni boshqarish, dorilar ombori, bemorlar, bloklangan akkauntlarni ochish, audit loglar, PDF hisobotlar, kassa. |
| **Farmatsevt** (`Pharmacist`) | Retseptlarni rasmiylashtirish, dorilar zaxirasi, bemorlar, ombor loglari va kassa. |
| **Dorixona texnigi** (`Pharmacy Technician`) | Dorilar zaxirasini ko‘rish va kassa (POS) amallari. |
| **Kassir** (`Cashier`) | Bemorlarni ko‘rish va kassa (POS) savdosini amalga oshirish. |

---

## 🛠 Texnologiyalar

* **Backend:** Python 3.13, FastAPI, SQLAlchemy, Pydantic V2, Passlib (`bcrypt`), PyJWT, Uvicorn
* **Frontend:** React 18, React Router v6, Material-UI (MUI v6 + DataGrid), jsPDF
* **Ma'lumotlar bazasi:** SQLite (`backend/pharmacy.db` — birinchi ishga tushganda avtomatik yaratiladi va namuna ma'lumotlar bilan to‘ldiriladi)

---

## 🚀 Ishga tushirish

### 1-usul: Windows’da bitta bosishda (`start.bat`)
Loyiha papkasidagi **`start.bat`** faylini ikki marta bosing — ham Backend, ham Frontend avtomatik ochiladi.

### 2-usul: PyCharm yoki terminal orqali

**1-terminal — Backend (FastAPI):**
```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\pip.exe install -r requirements.txt
.\.venv\Scripts\python.exe run.py
```
* Swagger API hujjatlari: `http://127.0.0.1:8000/docs`

**2-terminal — Frontend (React):**
```powershell
cd frontend
npm install --legacy-peer-deps
npm start
```
* Veb-ilova manzili: `http://localhost:3000`

---

## 🔑 Boshlang‘ich Demo Akkauntlar

| Rol | Email | Parol |
| :--- | :--- | :--- |
| **Dorixona menejeri** | `jumayevasliddin@gmail.com` | `asl1dd1n` |
| **Farmatsevt** | `pharmacist@pharmacy.uz` | `password123` |
| **Dorixona texnigi** | `tech@pharmacy.uz` | `password123` |
| **Kassir** | `cashier@pharmacy.uz` | `password123` |

---

## 📁 Loyiha tuzilishi

```text
dorixona-boshqaruv-tizimi/
├── backend/
│   ├── api_server/
│   │   ├── backend.py      # FastAPI endpointlar, Cookie-Auth, CORS, Middleware
│   │   ├── database.py     # SQLite ulanishi
│   │   ├── models.py       # SQLAlchemy modellari
│   │   ├── schema.py       # Pydantic sxemalari
│   │   └── seed.py         # Boshlang‘ich ma'lumotlar (seed)
│   ├── requirements.txt
│   └── run.py              # PyCharm uchun ishga tushirish nuqtasi
├── frontend/
│   ├── public/
│   └── src/
│       ├── Components/     # Header, BaseTable, EditDeleteTable, Modallar, ProtectedRoute
│       ├── Context/        # AuthContext (Cookie), LanguageContext (UZ/EN), ThemeContext (Light/Dark)
│       ├── i18n/           # translations.js (O‘zbekcha / Inglizcha lug‘at)
│       ├── Pages/          # Barcha sahifalar (Dashboard, Dorilar, Bemorlar, Xodimlar, POS)
│       └── Styles/         # CSS stillar
├── start.bat
└── README.md
```
