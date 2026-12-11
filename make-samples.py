#!/usr/bin/env python3
# Builds the two example files shipped with the site.
# Every figure below is invented for the example and is labelled as such on the page.
import csv, os

OUT = os.path.join(os.path.dirname(__file__), 'samples')
os.makedirs(OUT, exist_ok=True)

# ---------------------------------------------------------------- school (Arabic headers, two months)
school = [
    # December
    ("2026-12-02", "رسوم دراسية — دفعة ديسمبر", "رسوم دراسية", "إيراد", 62000),
    ("2026-12-02", "اشتراك الحافلات — ديسمبر", "اشتراك الحافلات", "إيراد", 6200),
    ("2026-12-05", "رسوم أنشطة ونادي", "أنشطة", "إيراد", 1800),
    ("2026-12-09", "تبرع من أولياء الأمور — مكتبة", "تبرعات", "إيراد", 2500),
    ("2026-12-01", "رواتب هيئة التدريس", "رواتب", "مصروف", 31500),
    ("2026-12-01", "رواتب الإداريين", "رواتب", "مصروف", 7400),
    ("2026-12-03", "إيجار المبنى — ديسمبر", "إيجار", "مصروف", 9000),
    ("2026-12-04", "كهرباء", "مرافق", "مصروف", 1650),
    ("2026-12-04", "مياه", "مرافق", "مصروف", 480),
    ("2026-12-06", "صيانة مكيفات — مبنى أ", "صيانة", "مصروف", 1250),
    ("2026-12-07", "مستلزمات مكتبية وطباعة", "مستلزمات", "مصروف", 2100),
    ("2026-12-08", "كتب ومصادر للمكتبة", "مستلزمات", "مصروف", 1450),
    ("2026-12-10", "وقود الحافلات", "نقل", "مصروف", 1900),
    ("2026-12-11", "إنترنت الخط الأرضي", "اتصالات", "مصروف", 420),
    ("2026-12-12", "حملة تسويق — تسجيل الفصل الثاني", "تسويق", "مصروف", 800),
    ("2026-12-14", "تنظيف المبنى — ديسمبر", "نظافة", "مصروف", 1600),
    ("2026-12-16", "تأمين طبي للطلاب — قسط", "تأمين", "مصروف", 2200),
    ("2026-12-18", "مكافآت مراقبي الامتحانات", "مكافآت", "مصروف", 900),
    ("2026-12-20", "متنوع", "متنوع", "", 340),
    ("2026-12-22", "الإجمالي", "الإجمالي", "", 81200),
    ("", "تسوية بنكية — لم يصل كشف", "مرافق", "مصروف", 275),
    # November
    ("2026-11-02", "رسوم دراسية — دفعة نوفمبر", "رسوم دراسية", "إيراد", 48000),
    ("2026-11-02", "اشتراك الحافلات — نوفمبر", "اشتراك الحافلات", "إيراد", 6100),
    ("2026-11-06", "رسوم أنشطة ونادي", "أنشطة", "إيراد", 1200),
    ("2026-11-01", "رواتب هيئة التدريس", "رواتب", "مصروف", 31500),
    ("2026-11-01", "رواتب الإداريين", "رواتب", "مصروف", 7400),
    ("2026-11-03", "إيجار المبنى — نوفمبر", "إيجار", "مصروف", 9000),
    ("2026-11-04", "كهرباء", "مرافق", "مصروف", 1980),
    ("2026-11-04", "مياه", "مرافق", "مصروف", 460),
    ("2026-11-07", "مستلزمات مكتبية وطباعة", "مستلزمات", "مصروف", 1750),
    ("2026-11-10", "وقود الحافلات", "نقل", "مصروف", 1850),
    ("2026-11-11", "إنترنت الخط الأرضي", "اتصالات", "مصروف", 420),
    ("2026-11-14", "تنظيف المبنى — نوفمبر", "نظافة", "مصروف", 1600),
    ("2026-11-19", "صيانة سبورة ذكية", "صيانة", "مصروف", 700),
    ("2026-11-25", "تسويق — إعلان محلي", "تسويق", "مصروف", 1200),
]

with open(os.path.join(OUT, 'example-school.csv'), 'w', newline='', encoding='utf-8-sig') as f:
    w = csv.writer(f)
    w.writerow(["التاريخ", "البيان", "التصنيف", "النوع", "المبلغ"])
    for r in school:
        w.writerow([r[0], r[1], r[2], r[3], r[4]])

# ---------------------------------------------------------------- clinic (English headers, two months)
clinic = [
    ("2026-12-03", "Consultations - week 1", "Consultations", "Income", 5200),
    ("2026-12-10", "Consultations - week 2", "Consultations", "Income", 4950),
    ("2026-12-17", "Consultations - week 3", "Consultations", "Income", 5480),
    ("2026-12-24", "Consultations - week 4", "Consultations", "Income", 4760),
    ("2026-12-06", "Dental procedures - implants", "Procedures", "Income", 9400),
    ("2026-12-13", "Dental procedures - crowns", "Procedures", "Income", 3900),
    ("2026-12-20", "Lab work billed to patients", "Lab", "Income", 1750),
    ("2026-12-01", "Salaries - clinical staff", "Salaries", "Expense", 12800),
    ("2026-12-01", "Salaries - reception and admin", "Salaries", "Expense", 3600),
    ("2026-12-02", "Rent - December", "Rent", "Expense", 5200),
    ("2026-12-04", "Electricity", "Utilities", "Expense", 880),
    ("2026-12-04", "Water", "Utilities", "Expense", 190),
    ("2026-12-05", "Dental supplies - consumables", "Supplies", "Expense", 2450),
    ("2026-12-09", "Sterilisation service", "Services", "Expense", 620),
    ("2026-12-11", "Lab reagents", "Supplies", "Expense", 1180),
    ("2026-12-15", "Equipment repair - chair 2", "Maintenance", "Expense", 940),
    ("2026-12-18", "Software subscription - records", "Software", "Expense", 210),
    ("2026-12-22", "Waste disposal contract", "Services", "Expense", 480),
    ("2026-12-28", "Local advertising", "Marketing", "Expense", 700),
    ("2026-11-03", "Consultations - November", "Consultations", "Income", 14900),
    ("2026-11-09", "Dental procedures - November", "Procedures", "Income", 8600),
    ("2026-11-20", "Lab work billed to patients", "Lab", "Income", 1400),
    ("2026-11-01", "Salaries - clinical staff", "Salaries", "Expense", 12800),
    ("2026-11-01", "Salaries - reception and admin", "Salaries", "Expense", 3600),
    ("2026-11-02", "Rent - November", "Rent", "Expense", 5200),
    ("2026-11-04", "Electricity", "Utilities", "Expense", 920),
    ("2026-11-04", "Water", "Utilities", "Expense", 175),
    ("2026-11-08", "Dental supplies - consumables", "Supplies", "Expense", 2050),
    ("2026-11-16", "Equipment repair - autoclave", "Maintenance", "Expense", 1450),
    ("2026-11-18", "Software subscription - records", "Software", "Expense", 210),
]

with open(os.path.join(OUT, 'example-clinic.csv'), 'w', newline='', encoding='utf-8-sig') as f:
    w = csv.writer(f)
    w.writerow(["Date", "Description", "Category", "Type", "Amount"])
    for r in clinic:
        w.writerow(list(r))

print("wrote", os.listdir(OUT))
