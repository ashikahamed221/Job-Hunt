# 💼 Job Connect – Job Application Tracker

Job Connect is a full-stack job application tracking platform built with the MERN stack. It helps job seekers organize job opportunities, manage their applications, and track their career journey from a single dashboard.

## 🚀 Live Demo

[View Job Connect](https://job-hunt-sigma-tan.vercel.app/)

## ✨ Features

- **User Authentication:** Secure user registration and login functionality.
- **Dashboard:** Get an overview of your job applications and their current statuses.
- **Job Management:** Add, view, update, and delete job application records.
- **Application Tracking:** Track applications based on their status, such as Applied, Interviewing, Rejected, and Saved.
- **Search & Filtering:** Easily find job opportunities using search and filtering options.
- **Personalized Experience:** Manage your job search activities through an individual user dashboard.
- **Responsive Design:** Access the application across desktop, tablet, and mobile devices.

## 🛠️ Tech Stack

**Frontend**

- React.js
- Vite
- JavaScript
- Tailwind CSS

**Backend**

- Node.js
- Express.js
- RESTful APIs
- JWT Authentication

**Database**

- MongoDB
- Mongoose

**Tools & Deployment**

- Git & GitHub
- Postman
- Vercel

## 📸 Screenshots

<img width="1917" height="920" alt="Jobconnect" src="https://github.com/user-attachments/assets/0ea26853-fb25-4251-b2b2-cc470f8e3ab7" />


## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/ashikahamed221/Job-Hunt.git
```

### 2. Navigate to the Project Directory

```bash
cd Job-Hunt
```

### 3. Install Frontend Dependencies

```bash
cd client
npm install
```

### 4. Install Backend Dependencies

Open another terminal:

```bash
cd server
npm install
```

### 5. Configure Environment Variables

Create a `.env` file inside your server directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NODE_ENV=development
```

Configure the frontend API base URL using the environment variable expected by your Vite application.

For example:

```env
VITE_API_URL=http://localhost:5000
```

### 6. Start the Backend Server

From the server directory:

```bash
npm run dev
```

### 7. Start the Frontend Application

From the client directory:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📂 Project Structure

```text
Job-Hunt/
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       └── ...
│
├── server/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── services/
│       └── server.js
│
├── .gitignore
└── README.md
```

*Note: Adjust the structure to match your actual repository.*

## 🔐 Environment Variables

| Variable     | Description                       |
| ------------ | --------------------------------- |
| PORT         | Backend server port               |
| MONGO_URI    | MongoDB connection string         |
| JWT_SECRET   | Secret key for JWT authentication |
| NODE_ENV     | Application environment           |
| VITE_API_URL | Frontend backend API URL          |

Never commit your actual `.env` file or sensitive credentials to GitHub.

## 🎯 Project Purpose

Job Connect was developed to simplify the job application process by providing a centralized platform where job seekers can organize opportunities, monitor application progress, and manage their job search efficiently.

## 👨‍💻 Author

**Ashik Ahamed**

Full Stack Developer | MERN Stack Developer

- GitHub: [@ashikahamed221](https://github.com/ashikahamed221)
- Portfolio: [Visit My Portfolio](https://my-portfolio-three-liart-33.vercel.app/)

---

⭐ If you find this project useful, consider giving it a star!
