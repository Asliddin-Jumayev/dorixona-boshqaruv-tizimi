# Dorixona Boshqaruv Tizimi

**FastAPI + React + SQLite** asosida yaratilgan zamonaviy dorixona boshqaruvi va kassa (POS) tizimi.

## Asosiy imkoniyatlar

- **Cookie-Session Avtorizatsiya (`HttpOnly`):** 5 daqiqalik xavfsiz cookie-sessiya (`/auth/login`, `/auth/logout`, `/auth/me`).
- **4 xil foydalanuvchi roli (RBAC):**
  - **Dorixona menejeri (`Pharmacy Manager`):** xodimlar, dorilar, bemorlar, ombor o‘zgarishlari, bloklangan akkauntlar, moliyaviy va ombor PDF hisobotlari.
  - **Farmatsevt (`Pharmacist`):** retseptlarni rasmiylashtirish, dorilar va bemorlarni ko‘rish.
  - **Dorixona texnigi (`Pharmacy Technician`):** dorilar zaxirasi va kassa.
  - **Kassir (`Cashier`):** kassa (POS) savdosi va bemorlar.
- **Ikki tilli interfeys (`UZ / EN`):** O‘zbekcha va Inglizcha to‘liq tarjima.
- **Kunduzgi va Tungi rejim (`Light / Dark`):** Material-UI asosidagi zamonaviy dizayn.
- **SQLite Baza (`pharmacy.db`):** Tashqi serversiz ishlaydi, birinchi ishga tushganda boshlang‘ich ma'lumotlar avtomatik yaratiladi.

## Ishga tushirish

### 1. Backend (FastAPI)

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\pip.exe install -r requirements.txt
.\.venv\Scripts\python.exe run.py
```

Backend manzili: `http://127.0.0.1:8000/docs`

### 2. Frontend (React)

```powershell
cd frontend
npm install --legacy-peer-deps
npm start
```

Frontend manzili: `http://localhost:3000`

*(Windows’da bitta bosishda ishga tushirish uchun `start.bat` faylidan foydalanishingiz mumkin.)*
