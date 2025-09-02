# Job Board - MERN Stack Application

A full-featured job board application built with the MERN (MongoDB, Express.js, React, Node.js) stack. This application allows employers to post job openings and job seekers to browse and search for opportunities.

## Features

### Backend Features
- **User Authentication**: Secure registration and login with JWT tokens
- **Password Security**: Bcrypt hashing for password protection
- **Job Management**: Full CRUD operations for job postings
- **User Roles**: Support for regular users, employers, and admins
- **Search & Filtering**: Advanced job search with multiple filters
- **RESTful API**: Well-structured API endpoints with proper error handling
- **Data Validation**: Comprehensive input validation and sanitization
- **Database Integration**: MongoDB with Mongoose ODM

### Frontend Features
- **Modern React App**: Built with functional components and hooks
- **Responsive Design**: Mobile-first design that works on all devices
- **User Authentication**: Login/register forms with real-time validation
- **Job Browsing**: Interactive job listings with search and filtering
- **Job Management**: Create, edit, and delete job postings
- **User Dashboard**: Personal dashboard for managing posted jobs
- **React Router**: Client-side routing for single-page application experience
- **React Query**: Efficient data fetching and caching
- **Context API**: Global state management for authentication

## Technology Stack

### Backend
- **Node.js**: JavaScript runtime environment
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **JWT**: JSON Web Tokens for authentication
- **Bcrypt.js**: Password hashing
- **Express Validator**: Input validation middleware
- **CORS**: Cross-origin resource sharing
- **Dotenv**: Environment variable management

### Frontend
- **React**: JavaScript library for user interfaces
- **React Router DOM**: Client-side routing
- **React Query**: Data fetching and caching
- **Axios**: HTTP client for API requests
- **CSS3**: Modern styling with Flexbox and Grid
- **Context API**: State management

## Project Structure

```
job-board/
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   └── jobController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   └── Job.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── jobs.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   └── manifest.json
│   ├── src/
│   │   ├── components/
│   │   │   ├── Jobs/
│   │   │   │   ├── JobCard.js
│   │   │   │   └── JobSearch.js
│   │   │   ├── Layout/
│   │   │   │   ├── Header.js
│   │   │   │   └── Footer.js
│   │   │   └── UI/
│   │   │       └── LoadingSpinner.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── JobDetails.js
│   │   │   ├── CreateJob.js
│   │   │   ├── EditJob.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   └── Dashboard.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

### 1. Clone or Download the Project
Download the project files and place them in your desired directory.

### 2. Backend Setup

#### Install Dependencies
```bash
cd job-board/backend
npm install
```

#### Environment Configuration
1. Copy the environment example file:
```bash
cp .env.example .env
```

2. Edit `.env` file with your configuration:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/jobboard
JWT_SECRET=your-super-secret-jwt-key-here-make-it-long-and-complex
JWT_EXPIRE=30d
CLIENT_URL=http://localhost:3000
```

**Important**: Change `JWT_SECRET` to a strong, unique secret key for production.

#### Database Setup
- **Local MongoDB**: Make sure MongoDB is installed and running on your system
- **MongoDB Atlas**: Create a cluster and use the connection string in `MONGODB_URI`

#### Start the Backend Server
```bash
# Development mode with auto-restart
npm run dev

# Or production mode
npm start
```

The backend server will start on `http://localhost:5000`

### 3. Frontend Setup

#### Install Dependencies
```bash
cd job-board/frontend
npm install
```

#### Environment Configuration
1. Copy the environment example file:
```bash
cp .env.example .env
```

2. Edit `.env` file if needed:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_NAME=Job Board
REACT_APP_VERSION=1.0.0
```

#### Start the Frontend Application
```bash
npm start
```

The frontend application will start on `http://localhost:3000`

## Usage

### 1. Access the Application
Open your browser and navigate to `http://localhost:3000`

### 2. User Registration
- Click "Sign Up" to create a new account
- Choose between "Job Seeker" or "Employer" account type
- Fill in the required information

### 3. Browse Jobs
- View all available jobs on the home page
- Use the search and filter functionality to find specific jobs
- Click on any job to view detailed information

### 4. Post Jobs (Employers)
- Login with an employer account
- Navigate to "Post Job" or use the dashboard
- Fill in the job details and submit

### 5. Manage Jobs
- Access your dashboard to view and manage your posted jobs
- Edit or delete existing job postings
- Track application statistics

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user info

### Jobs
- `GET /api/jobs` - Get all jobs (with search/filter parameters)
- `GET /api/jobs/:id` - Get single job by ID
- `POST /api/jobs` - Create new job (authenticated)
- `PUT /api/jobs/:id` - Update job (owner only)
- `DELETE /api/jobs/:id` - Delete job (owner only)
- `GET /api/jobs/my-jobs` - Get current user's jobs

### Query Parameters for Job Search
- `search` - Text search across title, description, company
- `location` - Filter by job location
- `company` - Filter by company name
- `jobType` - Filter by job type (full-time, part-time, etc.)
- `experienceLevel` - Filter by experience level
- `salaryMin` - Minimum salary filter
- `salaryMax` - Maximum salary filter
- `page` - Page number for pagination
- `limit` - Number of items per page

## Development

### Backend Development
```bash
cd backend
npm run dev  # Uses nodemon for auto-restart
```

### Frontend Development
```bash
cd frontend
npm start    # React development server with hot reload
```

### Code Structure Guidelines
- **Controllers**: Handle business logic and API responses
- **Models**: Define database schemas and validations
- **Middleware**: Handle authentication and request processing
- **Routes**: Define API endpoints and validation rules
- **Components**: Reusable React components
- **Pages**: Main application views
- **Services**: API communication and external services
- **Context**: Global state management

## Production Deployment

### Backend Deployment
1. Set environment variables for production
2. Use a process manager like PM2
3. Set up reverse proxy with Nginx
4. Use MongoDB Atlas for database hosting

### Frontend Deployment
1. Build the React application:
```bash
npm run build
```
2. Serve the build folder using a web server
3. Configure environment variables for production API URL

### Environment Variables for Production
- Use strong, unique JWT secrets
- Use production MongoDB connection string
- Set NODE_ENV to "production"
- Configure CORS for your domain

## Security Features

- **Password Hashing**: All passwords are hashed using bcrypt
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Comprehensive validation on all inputs
- **CORS Protection**: Configured for specific origins
- **Error Handling**: Secure error messages without exposing sensitive information
- **Rate Limiting**: Consider implementing rate limiting for production

## Contributing

1. Fork the project
2. Create a feature branch
3. Make your changes
4. Add appropriate tests
5. Commit your changes
6. Push to the branch
7. Create a Pull Request

## Troubleshooting

### Common Issues

#### Backend Issues
- **MongoDB Connection Error**: Check if MongoDB is running and connection string is correct
- **JWT Secret Error**: Ensure JWT_SECRET is set in environment variables
- **Port Already in Use**: Change PORT in .env file or kill the process using the port

#### Frontend Issues
- **API Connection Error**: Check if backend server is running on correct port
- **Build Errors**: Clear node_modules and reinstall dependencies
- **Environment Variables**: Ensure all required environment variables are set

#### Database Issues
- **Connection Timeout**: Check MongoDB service status
- **Authentication Failed**: Verify MongoDB credentials
- **Database Not Found**: MongoDB will create the database automatically on first connection

### Getting Help
- Check the browser console for frontend errors
- Check the server logs for backend errors
- Ensure all dependencies are installed correctly
- Verify environment variables are set properly

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Built with the MERN stack
- Uses modern React patterns and hooks
- Implements industry-standard authentication practices
- Follows RESTful API design principles

---

**Note**: This is a demonstration project. For production use, additional security measures, testing, and optimization should be implemented.