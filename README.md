# 📊 Interactive Sales Analytics Dashboard (2025 Edition)

A sleek, modern, dark-themed **Sales Analytics Dashboard** designed for real-time visualization of key performance indicators (KPIs), agent performance, and sector analysis. 

The dashboard operates on a serverless architecture utilizing **Google Sheets** as the database and **Google Apps Script** as the backend API layer to feed data dynamically into a highly interactive Bootstrap-based frontend.

---

## 🔗 Quick Links

*   🚀 **[Live Interactive Dashboard](https://script.google.com/macros/s/AKfycbww8crWpFQQdHv48ZDEYyeFXraPGkANi_wN3a3OjPs1bMMSjExkAif411yY1fTLIaBHPQ/exec)**
*   📅 **[Google Sheets Dataset](https://docs.google.com/spreadsheets/d/18kRBSxZaQF4mGLaHiThMZ5AFXtNd5a0hl5EIohzbVpU/edit?usp=sharing)**

---

## 🖥️ Dashboard Preview

![Sales Dashboard Preview](./dashboard.png)
*Figure 1: Main interactive view of the Sales Analytics Dashboard restricted to 2025 data.*

---

## ✨ Features

*   🎯 **2025 Strict Filtering:** Data is optimized and restricted at both the backend (`Code.gs`) and frontend (`index.html`) levels to process and display records exclusively from the year 2025.
*   📈 **Dynamic Visualizations (Chart.js):** 
    *   Stacked bar chart displaying sales distributions.
    *   Toggle groupings on-the-fly between **Sales Rep** or **Sector**.
    *   Automatic adjustment between **Daily** and **Monthly** time scales depending on the selected date window.
    *   Resizable chart wrapper for comfortable viewing on any screen.
*   🔢 **Real-time KPI Scorecards:**
    *   **Total Sales:** Sum of all filtered transactions.
    *   **Number of Sales:** Transaction volume.
    *   **Average Sale Amount:** Value per transaction.
*   🔍 **Advanced Multi-Filter Controls:**
    *   Quick ranges (Year, Months, Custom).
    *   Date pickers (Start Date / End Date).
    *   Multi-select checkbox dropdowns for **Sales Reps** and **Sectors**.
    *   Instant **Reset** button to revert back to default 2025 view.
*   📋 **Synced Data Grid:** An auto-updating table matching the chart data, equipped with column/row totals and dark-mode aesthetics.

---

## 🛠️ Tech Stack

*   **Frontend:** HTML5, CSS3 (Custom Variables & Layouts), [Bootstrap 5.3.3](https://getbootstrap.com/), [Chart.js 4.4.3](https://www.chartjs.org/), [Chart.js Data Labels Plugin](https://chartjs-plugin-datalabels.netlify.app/).
*   **Backend / API:** Google Apps Script (`Code.gs`) exposing spreadsheet data securely.
*   **Database:** Google Sheets (housing transaction records in the `SALES` sheet).

---

## 📂 Project Structure

```
Data-to-HTML-Dashboard-Web-App/
├── Code.gs         # Google Apps Script backend controller
├── index.html      # Frontend HTML, styling, and Chart.js script
└── README.md       # Project documentation (this file)
```

---

## ⚙️ Setup & Deployment Instructions

To host this dashboard on your own Google Apps Script environment:

### 1. Database Setup
1. Open the [Google Sheets Dataset](https://docs.google.com/spreadsheets/d/18kRBSxZaQF4mGLaHiThMZ5AFXtNd5a0hl5EIohzbVpU/edit?usp=sharing).
2. Ensure you have a sheet named `SALES` with the following column structure:
   *   **Column A:** `DATE` (YYYY-MM-DD)
   *   **Column B:** `NAME` (Optional/Ignored)
   *   **Column C:** `SALES REP`
   *   **Column D:** `SECTOR`
   *   **Column E:** `AMOUNT` (Numeric values)

### 2. Deploying Backend (`Code.gs`)
1. In your Google Sheet, go to **Extensions** > **Apps Script**.
2. Replace the contents of the automatically created `Code.gs` file with the code in [`Code.gs`](./Code.gs) from this repository.
3. Save the script.

### 3. Deploying Frontend (`index.html`)
1. In the Apps Script editor, click on the **+** (Add a file) icon next to Files and select **HTML**.
2. Name the file `Index`.
3. Replace the template contents of `Index.html` with the code in [`index.html`](./index.html) from this repository.
4. Save the project.

### 4. Publishing the Web App
1. In the top-right corner of the Apps Script editor, click **Deploy** > **New deployment**.
2. Select **Web app** as the deployment type.
3. Configure the settings:
   *   **Description:** Sales Dashboard V1
   *   **Execute as:** Me (your email)
   *   **Who has access:** Anyone
4. Click **Deploy**, authorize permissions, and copy the generated **Web App URL**. This is your live dashboard link!
