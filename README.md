# MaintainXpert — Smart Notification System for Preventive & Predictive Maintenance in Manufacturing

> *"Predict. Prevent. Perform."* — **Your Plant's Digital Maintenance Brain.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel)](https://maintain-xpert-v-3-0.vercel.app/)
[![Problem Statement](https://img.shields.io/badge/Problem_Statement-SH10-2563EB?style=for-the-badge)](#problem-statement)
[![Tech Stack](https://img.shields.io/badge/Frontend-HTML5_%7C_TailwindCSS_%7C_JS-38B2AC?style=for-the-badge)](#technology-stack)

**Live Application:** [https://maintain-xpert-v-3-0.vercel.app/](https://maintain-xpert-v-3-0.vercel.app/)

## Demo Login Credentials

> **Note:** These accounts are for local testing and demo purposes only. Do not use these credentials in production.

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@gmail.com` | `admin123` |
| **Technician** | `technician@gmail.com` | `technician@123` |
| **Manager** | `manager@gmail.com` | `manager123` |

---

## Problem Statement (SH10)

In traditional manufacturing setups, preventive maintenance (PM) schedules are tracked manually and predictive maintenance (PdM) insights—where available—remain decentralized. This fragmentation results in missed maintenance intervals, unplanned machine breakdowns, high downtime costs, and reduced overall equipment effectiveness (OEE).

**MaintainXpert** solves this by providing a centralized, role-based web application that digitizes PM/PdM scheduling, simulates and monitors IoT sensor telemetry, enables instant QR-based shop-floor machine diagnostics, and automates multi-channel alert escalations for maintenance teams.

---

## Key Features & Mapping to Expected Outcomes

| Requirement / Outcome | MaintainXpert Implementation |
| :--- | :--- |
| **1. Machine-Wise PM Scheduling** | Supports calendar-based (daily/weekly/monthly) and runtime hour-based preventive maintenance scheduling across shop-floor assets. |
| **2. Predictive Maintenance (PdM) Integration** | Real-time condition monitoring and sensor simulation (`ai-notify.html`) that triggers predictive alerts when vibration, temperature, or pressure thresholds breach safe limits. |
| **3. Advance Automated Notifications** | Automated advance reminders and instant alert dispatching to assigned technicians via SMS/Email webhook integration (`POST /send-alert`). |
| **4. Escalation Alerts for Missed Tasks** | Built-in overdue task detection with automatic cooldown-managed escalation alerts to supervisors and managers. |
| **5. Maintenance History & Audit Logs** | Centralized maintenance history logs, machine repair tracking, remarks capture, and downloadable audit reports in **PDF** (`jsPDF`) and **Excel** (`SheetJS / XLSX`) formats. |
| **6. Role-Based Access & Dashboards** | Dedicated, segregated workspaces and navigation flows for **Supervisors** (shop-floor execution, QR scanning, task updates) and **Managers** (plant-wide KPIs, work order management, technician productivity, cost analytics). |
| **7. Shop-Floor QR Machine Scanner** | Camera-integrated QR code scanner (`machineScanner.html` powered by `html5-qrcode`) allowing technicians to scan equipment on the floor, inspect live health status, and log issues immediately. |
| **8. Theme & Multi-Language Support** | Persistent Light/Dark/System theme switching and multi-language localization (`English`, `Hindi`, `Telugu`, `Tamil`, `Spanish`) managed via `common.js`. |

---

## Project Architecture & Directory Structure

```text
maintainxpert/
├── index.html               # Role-based authentication portal (Supervisor & Manager login)
├── common.js                # Global state: Dark/Light theme engine & i18n localization
│
├── supervisor.html          # Supervisor Dashboard (urgent alerts, machine status, task scheduling)
├── maintenance.html         # Supervisor Maintenance execution & repair time tracking
├── machineScanner.html      # Live camera QR code scanner for instant machine diagnostics & issue reporting
├── Snotifications.html      # Supervisor notification center & alert feeds
├── Ssettings.html           # Supervisor profile, appearance, and language preferences
│
├── manager.html             # Manager Dashboard (plant KPIs, supervisor performance, work order progress)
├── Mmaintanence.html        # Manager Maintenance Task Monitoring & technician performance analytics
├── Mworkorders.html         # Full CRUD Work Order Management with PDF & Excel export
├── ai-notify.html           # AI Notify: IoT sensor simulation, predictive alerts & automated technician dispatch
├── Mnotifications.html      # Manager notification hub & follow-up assignment
├── Mreports.html            # Advanced Reports Dashboard (cost analysis, failure trends, efficiency charts)
├── reports.html             # Filterable Machine History & Audit Report generator (PDF/XLSX)
├── Msettings.html           # Manager system & account configuration
│
└── assets/                  # Team & UI media assets (*.jpeg, imp taglines.txt)
