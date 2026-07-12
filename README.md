# CSV-APP

An AI-powered CSV Importer that intelligently extracts and standardizes CRM lead information from any valid CSV format.

Unlike traditional CSV importers that require fixed column names and manual mapping, LeadMapper AI uses AI to understand different CSV structures and automatically convert them into a standardized CRM format.

---

## Problem Statement

Businesses receive leads from multiple sources:

* Facebook Lead Ads
* Google Ads
* Real Estate CRM exports
* Sales reports
* Marketing agency spreadsheets
* Excel sheets
* Manually created CSV files

Every source uses different column names and layouts.

Examples:

| Facebook Export | Google Ads Export | Expected CRM Field |
| --------------- | ----------------- | ------------------ |
| Full Name       | Customer Name     | Name               |
| Mobile          | Contact Number    | Phone              |
| Email Address   | Email             | Email              |
| Business Name   | Company           | Company            |

LeadMapper AI automatically identifies these variations and converts them into a single CRM-compatible format.

---

# Features

## Frontend Features

* Drag & Drop CSV Upload
* File Picker Upload
* CSV Preview Before Import
* Responsive Data Table
* Horizontal Scrolling
* Vertical Scrolling
* Sticky Table Headers
* Loading States
* Modern Dark UI
* Mobile Responsive Design

## Backend Features

* CSV Parsing
* AI-based Column Detection
* Automatic Field Mapping
* Confidence Scores for Predictions
* Validation of Records
* Standardized CRM Output
* Error Handling

---

# Tech Stack

## Frontend

* Next.js
* TypeScript
* Tailwind CSS
* React Dropzone
* PapaParse

## Backend

* Node.js
* Express.js
* TypeScript
* OpenAI API
* Multer

---

# Project Structure

```bash
leadmapper-ai/
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── types/
│   │
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── utils/
│   │   └── types/
│   │
│   └── package.json
│
└── README.md
```

---

# Application Flow

## Step 1: Upload CSV

User uploads a CSV file using:

* Drag and Drop
* File Picker

---

## Step 2: Preview Data

The application parses the CSV and displays:

* Uploaded rows
* Column names
* Preview table

No AI processing happens during this step.

---

## Step 3: Confirm Import

User clicks **Confirm Import**.

Frontend sends CSV data to backend API.

---

## Step 4: AI Processing

Backend performs:

* Column analysis
* Semantic understanding
* CRM field mapping
* Data validation

---

## Step 5: Return CRM Records

Backend returns standardized CRM records.

Example:

```json
[
  {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+91 9876543210",
    "company": "ABC Pvt Ltd",
    "source": "Facebook Ads",
    "confidence": 0.97
  }
]
```

---

# Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/leadmapper-ai.git
cd leadmapper-ai
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:3000
```

---

## Backend Setup

```bash
cd backend
npm install
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

---

## Environment Variables

Create a `.env` file inside backend directory:

```env
OPENAI_API_KEY=your_openai_key
PORT=5000
```

---

# API Endpoints

## Upload CSV

```http
POST /api/upload
```

Request:

```multipart/form-data
file: csv_file
```

---

## Confirm Import

```http
POST /api/import
```

Request:

```json
{
  "rows": []
}
```

---

# Future Improvements

* Multiple CRM Export Formats
* HubSpot Integration
* Salesforce Integration
* Zoho CRM Integration
* Duplicate Lead Detection
* Lead Scoring
* Bulk Import Processing
* Background Job Queue
* Webhook Support

---

# Screenshots

## Upload Page

*Add screenshot here*

## CSV Preview

*Add screenshot here*

## AI Parsed Result

*Add screenshot here*

---

# Example Supported CSV Formats

- Facebook Lead Export

- Google Ads Export

- Real Estate CRM Export

- Sales Reports

-Marketing Agency CSVs

- Excel Generated CSV Files

- Manual Spreadsheet Exports

---

# Author

**Tasnim Shamim**

Full Stack Developer | Next.js | NestJS | TypeScript | MERN | AI Applications



---

# License

This project is licensed under the MIT License.
