# Job Portal - Professional Job Search Platform

A comprehensive job portal that connects job seekers with employers through intelligent resume matching and streamlined application processes.

## Features

- **Resume Upload & Management**: Upload, edit, and manage multiple resumes in PDF/DOCX format
- **Job Search & Discovery**: Advanced job search with filters for location, type, and experience level
- **Intelligent Matching**: AI-powered candidate-job matching with percentage-based compatibility scores
- **Application Tracking**: Complete application lifecycle management for both candidates and employers
- **Company Profiles**: Detailed company information and job posting management
- **Real-time Notifications**: Instant updates for applications, messages, and job matches
- **Multi-lingual Support**: Communicate in preferred languages with integrated translation
- **Advanced Analytics**: Recruitment analytics and insights for employers

## Technology Stack

- **MongoDB**: For storing all application data
- **Express.js**: Backend API framework
- **React.js**: Frontend UI with a professional dark theme
- **Node.js**: JavaScript runtime environment
- **Tailwind CSS**: For responsive and beautiful UI
- **FontAwesome**: Professional icons throughout the interface
- **Cloudinary**: For resume file storage
- **JWT**: For secure authentication

## Getting Started

### Prerequisites

- Node.js (v16+)
- MongoDB
- Cloudinary account (for resume storage)

### Installation

1. Clone the repository

```
git clone https://github.com/yourusername/job-portal.git
cd job-portal
```

2. Create a `.env` file in the root directory based on `.env.example`

3. Install dependencies

```
npm run install:all
```

4. Start the development server

```
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## Project Structure

The project is organized with separate frontend and backend folders:

- `/frontend`: React.js application with modern UI
- `/backend`: Express.js RESTful API

## Key Features

### For Job Seekers
- **Profile Management**: Create and manage professional profiles
- **Resume Builder**: Build and upload professional resumes
- **Job Search**: Find jobs with advanced filtering options
- **Application Tracking**: Monitor application status in real-time
- **Skill Assessment**: Showcase skills and get matched with relevant jobs

### For Employers
- **Company Profile**: Showcase company culture and values
- **Job Posting**: Create detailed job postings with screening questions
- **Candidate Management**: Review and manage applications efficiently
- **AI Matching**: Get matched with qualified candidates automatically
- **Analytics Dashboard**: Track recruitment metrics and insights

## Development

### Frontend

The frontend is built with React.js and uses Tailwind CSS for styling. The main components include:

- Authentication (login/register)
- User dashboards (candidate and company)
- Resume upload and management
- Job search and application
- Company job posting management
- Candidate review and selection

### Backend

The backend provides a RESTful API with the following main features:

- User authentication and authorization
- Resume upload, parsing, and storage
- Job posting creation and management
- Application processing and matching
- Messaging between candidates and employers

## License

This project is licensed under the MIT License - see the LICENSE file for details.
