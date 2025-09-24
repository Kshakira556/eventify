Absolutely! Here's a **rewritten, fully comprehensive README.md** that explicitly includes steps to run both frontend and backend together.

---

```markdown
# Eventify – Event Registration Platform

Eventify is a lightweight event registration web application built with **React, TypeScript, Deno, and Oak**. Users can register for events through a multi-step form, while admins can view and manage registrations from a dedicated dashboard.

---

## **Features**

### **User-Facing**
- Multi-step registration form (wizard-style)
  - Step 1: Personal information (name, email)
  - Step 2: Event selection
  - Step 3: Confirmation and submission
- Form validation for required fields
- Success notification after submission

### **Admin**
- Admin dashboard to view all registrations
- Basic filtering and sorting (by event or date)
- Soft-delete (mark registration as inactive)
- Reactivate previously deleted registrations

### **Backend**
- RESTful API using **Deno + Oak**
- CRUD endpoints for registrations:
  - `GET /registrations` – fetch all registrations
  - `POST /registrations` – create new registration
  - `PATCH /registrations/:id` – update registration
- JSON file storage for MVP
- CORS enabled for frontend requests

---

## **Tech Stack**

| Layer        | Technology/Library             |
|-------------|-------------------------------|
| Frontend     | React, TypeScript, TailwindCSS |
| Backend      | Deno, Oak, TypeScript          |
| API          | REST                          |
| Storage      | JSON file (MVP)               |
| State        | React Context API             |

---

## **Project Structure**

```

eventify/
├── backend/
│   ├── server.ts          # Deno Oak server
│   ├── registrations.json # Local storage
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── pages/
│   │   │   │   ├── RegistrationPage.tsx
│   │   │   │   └── AdminDashboard.tsx
│   │   │   ├── tables/
│   │   │   │   └── RegistrationsList.tsx
│   │   │   └── context/
│   │   │       └── RegistrationContext.tsx
│   │   ├── ui/
│   │   │   ├── Input.tsx
│   │   │   └── Button.tsx
│   │   └── main.tsx
│   └── package.json
└── README.md

````

---

## **Installation & Running**

### **1. Backend (Deno)**
1. Install [Deno](https://deno.land/#installation)
2. Navigate to the backend folder:
```bash
cd backend
````

3. Start the backend server:

```bash
deno run --allow-net --allow-read --allow-write server.ts
```

* Server runs on: `http://localhost:8000`

---

### **2. Frontend (React)**

1. Navigate to the frontend folder:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

* App runs on: `http://localhost:5173`

---

### **3. Accessing the Application**

* **User Registration:** `http://localhost:5173/`
* **Admin Dashboard:** `http://localhost:5173/admin`

---

## **Usage**

### **User**

1. Open the registration page (`/`)
2. Complete the multi-step form
3. Submit registration
4. Receive success message

### **Admin**

1. Open `/admin`
2. View all registrations
3. Filter, sort, delete (soft-delete), or reactivate registrations

---

## **Future Enhancements**

* Replace JSON storage with a real database (PostgreSQL, MongoDB)
* Authentication & role-based access
* Email notifications for registrations
* Enhanced UI/UX for the multi-step form
* Server-side validation

---

## **Contributing**

1. Fork the repository
2. Create a branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m "Add feature"`
4. Push branch: `git push origin feature-name`
5. Create a Pull Request

---

## **License**

This project is licensed under the MIT License.

---

## **Author**

Shakira Knight

```

