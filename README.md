# Hospital Management System

This is a Full Stack Hospital Management System built with Java Spring Boot and React.

## System Architecture
* **Backend:** Java Spring Boot, Spring Data JPA, MySQL Driver, Spring Web
* **Frontend:** React, React Router, Axios, Bootstrap CSS
* **Database:** MySQL

## Database Schema (Automatically handled by Hibernate)
```sql
CREATE DATABASE IF NOT EXISTS hospital_db;
USE hospital_db;

-- Tables will be created automatically via spring.jpa.hibernate.ddl-auto=update
-- 1. patients: id, name, age, gender, contact
-- 2. doctors: id, name, specialization, contact
-- 3. appointments: id, patient_id, doctor_id, date, status
-- 4. bills: id, patient_id, amount, status
```

## API Endpoints
### Patients (`/api/patients`)
* `GET /` - Get all patients
* `POST /` - Create new patient
* `GET /{id}` - Get patient by ID
* `PUT /{id}` - Update patient
* `DELETE /{id}` - Delete patient

### Doctors (`/api/doctors`)
* `GET /` - Get all doctors
* `POST /` - Create new doctor
* `GET /{id}` - Get doctor by ID
* `PUT /{id}` - Update doctor
* `DELETE /{id}` - Delete doctor

### Appointments (`/api/appointments`)
* `GET /` - Get all appointments
* `POST /` - Create new appointment
* `GET /{id}` - Get appointment by ID
* `PUT /{id}` - Update appointment status
* `DELETE /{id}` - Delete appointment

### Bills (`/api/bills`)
* `GET /` - Get all bills
* `POST /` - Create new bill
* `GET /{id}` - Get bill by ID
* `PUT /{id}` - Update bill status
* `DELETE /{id}` - Delete bill

## Steps to Run the Project

### 1. Database Setup
Ensure you have MySQL running locally and create the database:
```sql
CREATE DATABASE hospital_db;
```
*(Optionally, modify `application.properties` in the backend to match your MySQL root password if it's not `root`.)*

### 2. Run the Backend (Spring Boot)
Navigate to the `backend` directory:
```bash
cd backend
mvn spring-boot:run
```
*(The backend runs on port 8080)*

### 3. Run the Frontend (React)
Navigate to the `frontend` directory:
```bash
cd frontend
npm install
npm run dev
```
*(The frontend runs on Vite, typically port 5173. Open the browser to see the dashboard)*
