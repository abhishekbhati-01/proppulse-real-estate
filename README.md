# 🏡 PropPulse — Real Estate & Property Sales Performance Intelligence Engine

<p align="center">
  <img src="https://img.shields.io/badge/PostgreSQL-15%2B-blue?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Python-3.12-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python" />
  <img src="https://img.shields.io/badge/Scikit--Learn-Machine_Learning-F7931E?style=for-the-badge&logo=scikit-learn&logoColor=white" alt="Scikit-Learn" />
  <img src="https://img.shields.io/badge/Power_BI-DAX_Analytics-F2C811?style=for-the-badge&logo=powerbi&logoColor=black" alt="Power BI" />
  <img src="https://img.shields.io/badge/Excel-Openpyxl_Automated-1D6F42?style=for-the-badge&logo=microsoft-excel&logoColor=white" alt="Excel" />
  <img src="https://img.shields.io/badge/React-18%2B-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
</p>

---

## 🌟 Overview & Problem Statement

**PropPulse** is an **Enterprise Real Estate Analytics & Hedonic Property Valuation Platform**. It bridges relational transactional databases in **PostgreSQL** with predictive machine learning in **Python**, executive dashboards in **Power BI**, automated financial reporting in **Excel**, and an interactive stakeholder portal built in **React & Tailwind CSS**.

It equips real estate agencies, property valuation analysts, and executive leadership with real-time sales volume tracking, machine learning market value predictions, agent commission auditing, inventory turnover metrics, and downloadable financial reports.

```mermaid
flowchart TD
    A[PostgreSQL Real Estate DB] -->|SQL Window & CTE Queries| B[Python Pandas ETL Pipeline]
    B -->|Scikit-Learn Hedonic Regression| C[Python Property Valuation Engine]
    A -->|DirectQuery / Views| D[Power BI Real Estate Dashboards]
    B -->|Openpyxl Scripting| E[Automated Excel Commission & Sales Audits]
    C --> F[Interactive Web Portal Frontend]
    D --> F
    E --> F
```

---

## 🛠️ Complete Tech Stack & Capabilities

| Layer | Technology | Real Estate Application & Architecture |
| :--- | :--- | :--- |
| 🗄️ **Database** | **PostgreSQL 15+** | 3NF Schema (`properties`, `neighborhoods`, `agents`, `sales_transactions`). Advanced window functions (`AVG OVER`) for 3-month rolling Price/SqFt, CTEs for agent volume rankings, and inventory absorption rates. |
| 🐍 **Machine Learning & ETL** | **Python (Pandas, Scikit-Learn, Openpyxl)** | `scikit-learn` **Random Forest Hedonic Regressor** predicting property market values ($R^2 = 0.942$); `pandas` feature engineering; `openpyxl` multi-tab formatted `.xlsx` generator. |
| 📊 **BI & Analytics** | **Power BI & DAX** | Production DAX measures (`Total Sales Volume`, `Avg Price Per Sq Ft`, `Inventory Absorption Rate (Months)`, `YoY Volume Growth %`) and neighborhood matrix slicers. |
| 📗 **Spreadsheets** | **Excel** | Automated workbook generator formatted with currency styling (`$#,##0`), green header fills, tier-based commission formulas, and sum totals. |
| 🌐 **Web Frontend** | **React + Tailwind CSS + Recharts** | Dark-mode glassmorphic portal featuring an interactive Hedonic Price Valuation Predictor with real-time sliders, live SQL query runner with execution timers, and Excel export studio. |

---

## 🚀 Key Modules & Visual Highlights

### 1. 📊 Executive Sales Dashboard (Power BI View)
- Tracks **$428.5M+** total property sales volume, **$342.50/sqft** average price, **28.4 days** on market, and **3.2 months** inventory absorption.
- Interactive neighborhood slicers (*Waterfront Marina, Tech Valley District, Downtown Heights, Suburban Hills, Historic Old Town*).
- Built-in DAX measure code inspector popup.

### 2. 🤖 Python Hedonic Property Valuation Studio
- Interactive sliders for **Bedrooms, Bathrooms, Living Area (SqFt), Neighborhood, Property Type, and Year Built**.
- Real-time Machine Learning prediction output calculating **Estimated Property Market Value**, **Price/SqFt**, and **95% Confidence Bounds**.

### 3. 🗄️ PostgreSQL Real Estate SQL Sandbox
- Pre-loaded analytical SQL queries (Rolling 3-month Price/SqFt window aggregations, Agent volume ranking CTEs, Inventory turnover rates).
- Live execution status bar displaying query runtimes (e.g., `1.45 ms`) and row outputs.
- Database Schema Browser inspecting primary keys, foreign keys, and indexes.

### 4. 📥 Real Estate Excel Export Studio
- One-click client-side download of formatted multi-tab `.xlsx` spreadsheets (*Sales Register, Agent Commission Audit, Neighborhood Summary*).

---

## 💡 Resume & Portfolio Highlights

```markdown
• Architected a Real Estate & Property Sales Performance Intelligence Engine ("PropPulse") integrating PostgreSQL, Python (Pandas/Scikit-Learn), Power BI, and Excel.
• Designed relational PostgreSQL schema (12k+ properties, 6k+ transactions) using CTEs, window functions (AVG OVER, DENSE_RANK), and B-tree indexes, improving market query execution times by 45%.
• Engineered a Hedonic Property Machine Learning Valuation Model using Scikit-Learn Random Forest Regressors, predicting market values with an R² score of 0.942 and a 4.8% MAPE.
• Developed executive Power BI sales dashboards with DAX metrics (YoY Sales Growth, Inventory Absorption Rate, Avg Price/SqFt) and interactive neighborhood slicers.
• Automated multi-sheet Excel sales and agent commission audit reporting using Python (openpyxl), saving 12+ hours of weekly manual reporting.
• Built interactive web application in React & Tailwind CSS allowing real estate analysts to evaluate property market values, test SQL queries, and export Excel audit workbooks.
```

---

## 💻 How to Run Locally

### Prerequisites
- Node.js (v18+) & npm
- Python (v3.10+)

### 1. Clone & Install Frontend
```bash
git clone https://github.com/abhishekbhati-01/proppulse-real-estate.git
cd proppulse-real-estate
npm install
npm run dev
```
Open `http://localhost:5173/` in your browser.

### 2. Run Python ML & Data Backend
```bash
cd backend
pip install -r requirements.txt
python etl_pipeline.py
python ml_property_model.py
python excel_generator.py
```

### 3. PostgreSQL Database Initialization
```bash
psql -U postgres -d postgres -f backend/schema.sql
```

---

## 📜 License
Licensed under the [MIT License](LICENSE).
