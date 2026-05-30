# Student Management Portal 🎓

A professional, high-fidelity, and fully responsive **Student Management Portal** built using Java Full Stack technologies. The application features a robust **Spring Boot** REST API backend, **JPA/Hibernate** for database persistence, and a stunning, responsive **Single Page Application (SPA)** frontend built with Vanilla HTML5, CSS3, and ES6 JavaScript.

---

## 🚀 Key Features

1. **Secure Admin Authentication**:
   - Sleek glassmorphism login interface.
   - Dynamic validation with session-like state persistence (`localStorage`).
   - Clean handling and visual display of incorrect credentials.

2. **Full CRUD Student Management**:
   - **Enrolment**: Intuitive form modal with real-time field validation.
   - **Details Directory**: Interactive datatable listing all students, dynamically rendered from backend.
   - **Profile Inspection**: Side drawer detail card showing all student metadata (including creation timestamps).
   - **Modification**: Seamless editing capability (pre-populating existing data).
   - **Deletion**: Two-factor verification deletion modal ensuring safety.

3. **Live Search Filter**:
   - Real-time search of students by **Student ID** or **Full Name** case-insensitively with a fast backend query.

4. **Dynamic Dashboard Analytics**:
   - Dynamic cards showing: Total Students, Active Departments, and Unique Courses.
   - Calculated in real-time.

5. **Premium Design Aesthetics**:
   - Curated HSL-based **Light and Dark theme support** with a seamless toggle switch.
   - Smooth gradients, subtle micro-animations (hover scales, spinners, fading modals).
   - Modern typography using *Outfit* and *Inter* fonts.
   - Dynamic sliding toast notification system for success, warnings, and errors.

---

## 🛠️ Technology Stack

- **Backend**: Java 17+, Spring Boot, JPA, Hibernate
- **Database**: MySQL 8.0 (Primary), H2 (In-memory fallback for isolated unit testing)
- **Frontend**: Vanilla HTML5, CSS3 (Variables, Grid, Flexbox, Keyframes), ES6 JavaScript (Fetch APIs, Event Engine)
- **Icons**: Boxicons CDN

---

## 📁 Repository Structure

```
studentmanagement/
├── .mvn/                               # Maven wrapper directory
├── src/
│   ├── main/
│   │   ├── java/com/student/portal/
│   │   │   ├── controller/             # REST APIs (StudentController, AuthController)
│   │   │   ├── exception/              # Global JSON exception handler
│   │   │   ├── model/                  # JPA Entity (Student.java) with constraints
│   │   │   ├── repository/             # Data repository (StudentRepository.java)
│   │   │   └── service/                # Business services (StudentService, StudentServiceImpl)
│   │   └── resources/
│   │       ├── static/                 # Frontend SPA assets (index.html, css/style.css, js/app.js)
│   │       ├── schema.sql              # MySQL Table Initialization Script
│   │       ├── data.sql                # MySQL Test Data Seeding Script
│   │       └── application.properties  # Database and App Configuration
│   └── test/
│       ├── java/com/student/portal/    # Isolated Context Tests
│       └── resources/
│           └── application.properties  # Isolated Test Configuration (H2 DB)
├── database_script.sql                 # Unified MySQL setup script (Deliverable)
├── student_management_api_collection.json # Postman API Collection (Deliverable)
├── pom.xml                             # Project object model file
└── README.md                           # Documentation (This file)
```

---

## 💾 Database Setup

A unified script `database_script.sql` is provided in the project root.

### Setup Steps:
1. Open your MySQL command line client or graphical interface (e.g., MySQL Workbench, DBeaver).
2. Execute the `database_script.sql` script to create the `student_portal` database, the `students` table, and seed initial test records:
   ```sql
   source database_script.sql;
   ```
3. Update the credentials in `src/main/resources/application.properties` to match your local installation:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/student_portal?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
   spring.datasource.username=root
   spring.datasource.password=YOUR_MYSQL_PASSWORD
   ```

---

## ⚡ How to Run the Application

The frontend assets are packaged directly into the Spring Boot backend JAR, making the application extremely easy to run with a single command:

1. Open a terminal/command prompt at the root of the project.
2. Build and run using the Maven Wrapper:
   - **Windows**:
     ```powershell
     ./mvnw.cmd spring-boot:run
     ```
   - **Linux/macOS**:
     ```bash
     chmod +x mvnw
     ./mvnw spring-boot:run
     ```
3. Once started, open your web browser and navigate to:
   ```
   http://localhost:8080
   ```

---

## 🔑 Administrative Access

- **Username**: `admin`
- **Password**: `admin123`

*(Note: These can be configured or changed inside `src/main/resources/application.properties` using the `app.admin.username` and `app.admin.password` properties).*

---

## 📋 REST API Endpoints

All API endpoints return standard, clean JSON payloads.

| Method | Endpoint | Description | Sample Body |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/auth/login` | Administrative credentials check | `{"username": "admin", "password": "admin123"}` |
| **POST** | `/api/students` | Enrol a new student (Validates fields) | `{"studentId":"STU-01", "fullName":"Alice", "emailId":"alice@example.com", ...}` |
| **GET** | `/api/students` | Get all students (Optional parameter: `?search=query`) | *None* |
| **GET** | `/api/students/{id}`| Get specific student details by database ID | *None* |
| **PUT** | `/api/students/{id}`| Update student details (Validates fields) | `{"studentId":"STU-01", "fullName":"Alice Updated", ...}` |
| **DELETE**| `/api/students/{id}`| Remove student record permanently | *None* |

---

## 📮 Postman Collection

The file `student_management_api_collection.json` in the project root can be imported directly into Postman to test all endpoints.
- Contains pre-configured payloads, URLs, and authentication tests.
- Includes success and failure test paths for robust verification.

---

## 🎨 Design Showcase

- **Dashboard Panel**: Large statistics overview widgets ( CSE, ECE, ME badges), clean tables with action icons.
- **Form Modals**: Modern overlays featuring rounded fields, elegant focus glow borders, and red invalid feedback texts.
- **Toast Alerts**: Small dynamic widgets sliding in from the right edge with status borders (Green for success, Blue for info, Red for errors, Orange for warnings).
- **Responsive Layout**: Adapts dynamically from huge screens down to small smartphones, complete with a slide-out hamburger menu.
