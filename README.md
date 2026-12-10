# 🏥 Hospital Management System (Web)

A clean, modular, and responsive web-based **Hospital Management System** built with vanilla HTML, CSS, and modular JavaScript. Designed with a layered client-side architecture to separate configuration, validation, data persistence, business logic, and UI rendering.

---

## ✨ Features

- **Patient & Appointment Management:** Register, view, update, and manage patient records and appointments seamlessly.
- **Modular JavaScript Architecture:** Clean separation of concerns across configuration, repositories, validators, and service layers.
- **Client-Side Validation:** Strict input validation to ensure accurate and reliable hospital data entry.
- **Responsive UI:** Modern, user-friendly interface styled with custom CSS for smooth navigation across devices.
- **Zero External Dependencies:** Lightweight and fast—runs directly in any modern browser without build tools.

---

## 📁 Project Structure

```text
hospital-management-web/
├── index.html          # Main application entry point & UI layout
├── styles.css          # Global styling, layout, and responsive design
└── js/
    ├── config.js       # App constants, keys, and configuration settings
    ├── repository.js   # Data storage & retrieval layer (LocalStorage / state)
    ├── validators.js   # Form and data validation rules
    ├── services.js     # Core business logic & CRUD operations
    └── app.js          # DOM manipulation, event listeners & UI initialization
