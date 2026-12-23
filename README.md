<div align="center">

# 🏠 HomeEase

### Smart Home Service Booking Platform

A full-stack web application for booking and managing home maintenance, cleaning and vehicle care services.

## 🌐 [Live Demo – Click Here](https://home-ease-iota.vercel.app/)

![Java](https://img.shields.io/badge/Java-25-orange?style=for-the-badge)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![Spring Security](https://img.shields.io/badge/Spring_Security-6DB33F?style=for-the-badge&logo=springsecurity&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

</div>

---

## 📖 About the Project

HomeEase is a full-stack home service booking platform developed using React.js, Java Spring Boot and MySQL.

The application enables customers to explore available services, schedule appointments, track booking progress and manage their service requests through a centralized dashboard.

Administrators can manage customer bookings, update service statuses and monitor booking activity through a dedicated administration portal.

---

## 🎯 Problem Statement

Finding reliable home maintenance services and coordinating appointments can be difficult and time-consuming.

Customers often face challenges such as:

- Difficulty finding suitable home services.
- Manual appointment scheduling.
- Lack of visibility into booking progress.
- Difficulty managing multiple service requests.
- Lack of centralized booking management.

## 💡 Solution

HomeEase provides a digital platform where customers can browse service categories, submit appointment requests and track their bookings.

A dedicated admin dashboard simplifies booking management and service status updates.

---

## ✨ Key Features

### 👤 Customer Module

- Customer registration and login
- JWT-based authentication
- Interactive customer dashboard
- Service search functionality
- Online appointment booking
- Date and time selection
- Booking confirmation
- Booking history
- Booking progress tracking
- Pending booking cancellation
- Booking status filters
- Password visibility toggle
- Responsive user interface

### 🛡️ Admin Module

- Dedicated administrator login
- Role-based access control
- Interactive admin dashboard
- Customer management
- Booking management
- Booking approval and rejection
- Service status updates
- Booking statistics
- Service analytics
- Pending booking notifications
- Search and filtering
- CSV export
- Dark mode support

### 🔐 Security Features

- Spring Security integration
- JWT authentication
- BCrypt password hashing
- Role-based API authorization
- Protected frontend routes
- Stateless authentication
- CORS configuration
- Request validation

---

## 🛠️ Available Services

| Service | Description |
|---------|-------------|
| ⚡ Electrician | Electrical wiring and repairs |
| 🔧 Plumbing | Pipe repairs and water leakage |
| 🧹 Home Cleaning | Residential cleaning services |
| ❄️ AC Repair | Air conditioner maintenance |
| 🎨 Painting | Interior and exterior painting |
| 🔨 Carpentry | Furniture and wooden fittings |
| 🚗 Car Cleaning | Interior and exterior car care |
| 🏍️ Bike Washing | Two-wheeler cleaning services |

---

## 💻 Technology Stack

### Frontend

| Technology | Purpose |
|------------|---------|
| React.js | Component-based user interface |
| JavaScript | Application logic |
| HTML5 | Page structure |
| CSS3 | Styling and responsive design |
| React Router | Page navigation |
| Axios | REST API communication |
| Lucide React | User interface icons |
| Vite | Frontend development and build |

### Backend

| Technology | Purpose |
|------------|---------|
| Java 25 | Programming language |
| Spring Boot | Backend development |
| Spring Security | Authentication and authorization |
| Spring Data JPA | Database operations |
| Hibernate | Object-relational mapping |
| JWT | Token-based authentication |
| Lombok | Reducing boilerplate code |
| Maven | Dependency management |
| REST API | Client-server communication |

### Database and Tools

| Technology | Purpose |
|------------|---------|
| MySQL | Relational database |
| Git | Version control |
| GitHub | Source code hosting |
| VS Code | Development environment |

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[Customer] --> C[React Frontend]
    B[Administrator] --> C

    C -->|HTTP Requests via Axios| D[Spring Boot REST API]

    D --> E[Spring Security and JWT]

    E --> F[Controller Layer]

    F --> G[Service Layer]

    G --> H[Repository Layer]

    H --> I[Spring Data JPA and Hibernate]

    I --> J[(MySQL Database)]
```

The project follows a layered backend architecture to separate request handling, business logic and database operations.

---

## 📅 Booking Workflow

```mermaid
flowchart TD
    A[Customer Login] --> B[Select Service]
    B --> C[Enter Appointment Details]
    C --> D[Submit Booking]
    D --> E[Pending]

    E --> F[Confirmed]
    E --> G[Rejected]
    E --> H[Cancelled]

    F --> I[In Progress]
    F --> H
    I --> J[Completed]

    style E fill:#fef3c7,color:#92400e
    style F fill:#dbeafe,color:#1d4ed8
    style G fill:#fee2e2,color:#b91c1c
    style H fill:#fee2e2,color:#b91c1c
    style I fill:#ede9fe,color:#6d28d9
    style J fill:#dcfce7,color:#166534
```

### Booking Statuses

| Status | Description |
|--------|-------------|
| 🟡 PENDING | Waiting for administrator approval |
| 🔵 CONFIRMED | Booking approved |
| 🟣 IN_PROGRESS | Service has started |
| 🟢 COMPLETED | Service successfully completed |
| 🔴 CANCELLED | Booking cancelled |
| 🔴 REJECTED | Booking rejected by administrator |

---

## 📂 Project Structure

```text
HomeEase/
│
├── backend/
│   ├── src/main/java/com/homeease/
│   │   ├── config/
│   │   ├── controller/
│   │   ├── dto/
│   │   ├── entity/
│   │   ├── repository/
│   │   ├── service/
│   │   └── BackendApplication.java
│   │
│   ├── src/main/resources/
│   ├── pom.xml
│   └── mvnw.cmd
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── home.jsx
│   │   │   ├── login.jsx
│   │   │   ├── register.jsx
│   │   │   ├── dashboard.jsx
│   │   │   ├── booking.jsx
│   │   │   ├── mybookings.jsx
│   │   │   ├── admin.jsx
│   │   │   └── adminlogin.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

---

## 🗄️ Database Design

HomeEase uses MySQL to store customer accounts and service bookings.

### Users Table

| Field | Description |
|-------|-------------|
| id | Unique user identifier |
| name | Customer name |
| email | Registered email address |
| password | BCrypt password hash |
| phone | Contact number |
| role | CUSTOMER or ADMIN |

### Bookings Table

| Field | Description |
|-------|-------------|
| id | Unique booking identifier |
| user_id | Associated user |
| service | Selected service |
| name | Appointment contact name |
| phone | Contact number |
| date | Appointment date |
| time | Preferred time |
| address | Service location |
| description | Service requirements |
| status | Current booking status |

### Entity Relationship

```mermaid
erDiagram
    USERS ||--o{ BOOKINGS : creates

    USERS {
        bigint id PK
        string name
        string email
        string password
        string phone
        string role
    }

    BOOKINGS {
        bigint id PK
        bigint user_id FK
        string service
        string name
        string phone
        date date
        time time
        string address
        string description
        string status
    }
```

---

## 🔗 REST API Endpoints

### Authentication APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register customer |
| POST | `/api/auth/login` | Authenticate user |

### Customer APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/bookings` | Create booking |
| GET | `/api/bookings/my` | Retrieve customer bookings |
| PUT | `/api/bookings/{id}/cancel` | Cancel pending booking |

### Admin APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/dashboard` | Retrieve dashboard data |
| GET | `/api/admin/me` | Retrieve admin profile |
| PUT | `/api/admin/bookings/{id}/status` | Update booking status |

Protected API requests use the Authorization header:

```text
Authorization: Bearer <JWT_TOKEN>
```

---

## ⚙️ Installation and Setup

### Prerequisites

- Java JDK 25
- Node.js and npm
- MySQL Server
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/sravani2786/HomeEase.git
cd HomeEase
```

### 2. Create the Database

Open MySQL and execute:

```sql
CREATE DATABASE IF NOT EXISTS homeease;
```

### 3. Configure the Backend

Create a local configuration file at:

```text
backend/src/main/resources/application.properties
```

Example database configuration:

```properties
spring.application.name=homeease

spring.datasource.url=jdbc:mysql://localhost:3306/homeease
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=update

server.port=8080
```

Configure the database credentials and JWT secret using environment variables. Ensure the JWT property name and key format match the application's JwtConfig and JwtService classes.

Local configuration files are excluded from version control.

Do not commit passwords, private keys or JWT secrets.

### 4. Run the Backend

Open a terminal in the project root.

```bash
cd backend
```

Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

Linux or macOS:

```bash
./mvnw spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

### 5. Run the Frontend

Open another terminal in the project root.

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

### 6. Access the Application

| Page | URL |
|------|-----|
| Homepage | http://localhost:5173/ |
| Customer Login | http://localhost:5173/login |
| Registration | http://localhost:5173/register |
| Customer Dashboard | http://localhost:5173/dashboard |
| My Bookings | http://localhost:5173/my-bookings |
| Admin Login | http://localhost:5173/admin/login |
| Admin Dashboard | http://localhost:5173/admin |

New registrations receive the customer role. Administrator accounts must be provisioned separately.

---

## 🧪 Functional Testing

The following workflows have been manually exercised during local development.

- Customer authentication
- Service appointment creation
- Booking cancellation
- Administrator login
- Booking confirmation
- Booking completion
- Customer booking status updates
- Protected page redirects
- Customer login rejection on the admin portal

Additional backend authorization and automated integration testing remain planned.

---

## 🚀 Future Enhancements

- Service provider registration and assignment
- Online payment gateway integration
- Customer ratings and reviews
- Email and SMS notifications
- Location-based service discovery
- Password recovery
- Invoice generation
- Automated integration testing
- Cloud deployment

---

## 👩‍💻 Developer

**GitHub:** [@sravani2786](https://github.com/sravani2786)

### Skills Demonstrated

- Full Stack Web Development
- RESTful API Development
- Authentication and Authorization
- Relational Database Management
- Responsive UI Design
- React State Management
- Java Backend Development
- Git and GitHub

---

<div align="center">

### HomeEase — Making everyday services easier to manage.

⭐ If you find this project useful, consider giving it a star!

</div>