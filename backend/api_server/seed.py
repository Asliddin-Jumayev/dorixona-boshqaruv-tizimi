from datetime import date, datetime, timedelta
from sqlalchemy.orm import Session
from . import models


def seed_database(db: Session, hash_password_fn) -> None:
    """Populate initial demo data if the database has no users yet."""
    if db.query(models.User).first() is not None:
        return

    default_pw = hash_password_fn("password123")

    users = [
        models.User(
            first_name="Ahroriddin",
            last_name="Yorqulov",
            user_type=models.UserType.PHARMACY_MANAGER,
            email="ahroriddinyorqulov@gmail.com",
            password=hash_password_fn("ahror1331"),
            is_locked_out=False,
            is_deleted=False,
        ),
        models.User(
            first_name="Malika",
            last_name="Toshmatova",
            user_type=models.UserType.PHARMACIST,
            email="pharmacist@pharmacy.uz",
            password=default_pw,
            is_locked_out=False,
            is_deleted=False,
        ),
        models.User(
            first_name="Sardor",
            last_name="Alimov",
            user_type=models.UserType.PHARMACY_TECHNICIAN,
            email="tech@pharmacy.uz",
            password=default_pw,
            is_locked_out=False,
            is_deleted=False,
        ),
        models.User(
            first_name="Dilnoza",
            last_name="Rustamova",
            user_type=models.UserType.CASHIER,
            email="cashier@pharmacy.uz",
            password=default_pw,
            is_locked_out=False,
            is_deleted=False,
        ),
    ]
    db.add_all(users)
    db.flush()

    today = date.today()
    medications = [
        models.Medication(
            name="Amoxicillin",
            dosage="500mg",
            quantity=120,
            prescription_required=True,
            expiration_date=today + timedelta(days=365),
            dollars_per_unit=1.25,
        ),
        models.Medication(
            name="Paracetamol",
            dosage="500mg",
            quantity=250,
            prescription_required=False,
            expiration_date=today + timedelta(days=400),
            dollars_per_unit=0.45,
        ),
        models.Medication(
            name="Ibuprofen",
            dosage="400mg",
            quantity=12,  # Low stock alert
            prescription_required=False,
            expiration_date=today + timedelta(days=180),
            dollars_per_unit=0.75,
        ),
        models.Medication(
            name="Azithromycin",
            dosage="250mg",
            quantity=45,
            prescription_required=True,
            expiration_date=today + timedelta(days=14),  # Expiring soon alert
            dollars_per_unit=2.50,
        ),
        models.Medication(
            name="Metformin",
            dosage="850mg",
            quantity=90,
            prescription_required=True,
            expiration_date=today + timedelta(days=240),
            dollars_per_unit=0.95,
        ),
        models.Medication(
            name="Vitamin C",
            dosage="1000mg",
            quantity=8,  # Low stock alert
            prescription_required=False,
            expiration_date=today + timedelta(days=10),  # Expiring soon alert
            dollars_per_unit=0.60,
        ),
    ]
    db.add_all(medications)
    db.flush()

    patients = [
        models.Patient(
            first_name="Jasur",
            last_name="Rakhimov",
            date_of_birth=date(1990, 5, 14),
            address="Toshkent, Chilonzor 7-kvartal",
            phone_number="+998901234567",
            email="jasur.r@example.uz",
            insurance_name="O'zbekinvest",
            insurance_group_number="GRP-101",
            insurance_member_id="MEM-4421",
        ),
        models.Patient(
            first_name="Nilufar",
            last_name="Saidova",
            date_of_birth=date(1985, 11, 22),
            address="Toshkent, Yunusobod 4-mavze",
            phone_number="+998917654321",
            email="nilufar.s@example.uz",
            insurance_name="Gross Insurance",
            insurance_group_number="GRP-204",
            insurance_member_id="MEM-8832",
        ),
    ]
    db.add_all(patients)
    db.flush()

    prescriptions = [
        models.Prescription(
            patient_id=patients[0].id,
            user_entered_id=users[0].id,
            user_filled_id=None,
            date_prescribed=today,
            filled_timestamp=None,
            medication_id=medications[0].id,
            doctor_name="Dr. Olimov",
            quantity=20,
        ),
        models.Prescription(
            patient_id=patients[1].id,
            user_entered_id=users[1].id,
            user_filled_id=users[1].id,
            date_prescribed=today - timedelta(days=1),
            filled_timestamp=datetime.now() - timedelta(hours=5),
            medication_id=medications[4].id,
            doctor_name="Dr. Karimova",
            quantity=30,
        ),
    ]
    db.add_all(prescriptions)

    tx = models.Transaction(
        user_id=users[3].id,
        patient_id=patients[0].id,
        payment_method="Card",
        total_price=4.50,
    )
    db.add(tx)
    db.flush()

    tx_item = models.TransactionItem(
        transaction_id=tx.id,
        medication_id=medications[1].id,
        quantity=10,
        subtotal_price=4.50,
    )
    db.add(tx_item)

    db.commit()
