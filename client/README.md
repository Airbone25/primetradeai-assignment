# React Frontend - Project Management Application

A modern React frontend for the backend project management API with authentication (JWT), protected routes, and full CRUD operations for projects.

## Features

✅ **User Authentication**
- Register new users (with role selection: user/admin)
- Login with JWT token
- Automatic token storage and retrieval
- Logout functionality

✅ **Protected Dashboard**
- JWT token required for access
- Private routes with authentication guards
- User info display (email and role badge for admins)

✅ **CRUD Operations**
- View all projects
- Create new projects (admin only)
- Edit projects (admin only)
- Delete projects (admin only)

✅ **Error Handling & UI**
- Toast notifications for success/error messages
- Form validation with error messages
- Loading states for async operations
- Confirmation dialogs for delete operations
- Responsive design

## Installation

1. Install dependencies:
```bash
npm install
```

2. Configure the API URL in `.env`:
```bash
REACT_APP_API_URL=http://localhost:3000
```

3. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Folder Structure

```
src/
├── pages/           # Page components (Login, Register, Dashboard)
├── components/      # Reusable components (ProjectList, ProjectForm, PrivateRoute)
├── contexts/        # React context for auth state management
├── api/            # API service with axios
├── App.js          # Main app component with routing
└── index.js        # Entry point
```

## Key Technologies

- **React 18** - UI library
- **React Router v6** - Client-side routing
- **Axios** - HTTP client for API requests
- **React Toastify** - Toast notifications
- **CSS3** - Styling with gradients and animations

## Authentication Flow

1. User registers/logs in
2. Backend returns JWT token
3. Token is stored in localStorage
4. Token is automatically sent with API requests via axios interceptor
5. Protected routes redirect to login if token is missing
6. User can logout to clear token and session

## API Endpoints Used

- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `GET /all` - Get all projects (requires auth)
- `POST /create` - Create project (admin only)
- `GET /byId/:id` - Get project by ID (requires auth)
- `PATCH /update/:id` - Update project (admin only)
- `DELETE /delete/:id` - Delete project (admin only)

## Development

### Start development server:
```bash
npm start
```

### Build for production:
```bash
npm run build
```

### Run tests:
```bash
npm test
```

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| REACT_APP_API_URL | http://localhost:3000 | Backend API base URL |

## Error Handling

The app handles various error scenarios:
- Network errors
- Authentication failures
- Validation errors
- Authorization (403) errors
- API errors

All errors are displayed as toast notifications to the user.

## Notes

- Default admin user password should be set during registration
- JWT tokens expire after 30 minutes (server-side setting)
- All dates/IDs are managed server-side
- Form validation happens on both client and server

## License

MIT
