## 🚀 Live Demo

[Click Here to Explore MergeMoney](https://merge-money-client-six.vercel.app)
# MergeMoney – Smart Expense Sharing & Management

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Redux](https://img.shields.io/badge/Redux-Toolkit-764ABC?style=for-the-badge&logo=redux&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?style=for-the-badge&logo=vercel)

## Project Overview

MergeMoney is a modern expense-sharing and financial management application designed to simplify group expenses, track shared payments, and manage financial settlements.

Built using React, Redux Toolkit, and Vite, the application provides a responsive user interface, authentication, role-based access control, and centralized state management.

The platform helps individuals and groups manage their shared expenses in an organized and transparent manner.

## Project Links

- **Live Application:** [MergeMoney](https://merge-money-client.vercel.app)
- **Frontend Repository:** [MergeMoney Client](https://github.com/Shivvvk/MergeMoney-Client)
- **Backend Repository:** [MergeMoney Server](https://github.com/Shivvvk/MergeMoney-Server)

---

## Problem Statement

Managing shared expenses manually often leads to:

- Incorrect expense calculations.
- Confusion regarding outstanding payments.
- Difficulty tracking individual contributions.
- Delayed financial settlements.
- Lack of organized expense records.
- Financial disagreements among group members.

MergeMoney addresses these challenges by providing a centralized digital platform for recording expenses, managing groups, tracking payments, and monitoring settlements.

---

## Real-World Use Cases

MergeMoney can be used by:

- Students sharing hostel and accommodation expenses.
- Roommates managing rent, groceries, and utility bills.
- Friends splitting travel and vacation expenses.
- Families managing shared household expenditures.
- Teams tracking common expenses and reimbursements.
- Groups organizing events and managing shared budgets.

---

## Key Features

### Authentication and Authorization

- Google OAuth integration.
- User registration and login.
- Role-Based Access Control (RBAC).
- Protected routes with permission checks.
- Centralized user session management.
- Restricted access to unauthorized pages.

### Expense Management

- Create and manage group expenses.
- Record shared financial transactions.
- Track individual contributions.
- Monitor outstanding balances.
- View expense details and settlement summaries.

### Group Management

- Create and manage expense groups.
- Manage group members.
- Assign user roles and permissions.
- View group-related expense information.
- Organize shared financial activities.

### Payment Management

- Track pending payments.
- Manage financial settlements.
- View payment information.
- Monitor outstanding obligations.

### User Management

- User profile management.
- User role and permission management.
- Subscription management.
- Access-controlled user operations.

### Responsive User Interface

- Responsive layouts using Bootstrap.
- Reusable React components.
- User-friendly navigation.
- Consistent application styling.

---

## Technology Stack

| Technology | Purpose |
|------------|---------|
| React 19 | Frontend development |
| JavaScript | Application logic |
| Redux Toolkit | Centralized state management |
| React Redux | React and Redux integration |
| React Router DOM | Client-side routing |
| Bootstrap 5 | Responsive styling |
| React Bootstrap | UI components |
| Vite | Development and build tool |
| Axios | HTTP requests and API integration |
| Google OAuth | User authentication |
| ESLint | Code quality and consistency |
| Git & GitHub | Version control |
| Vercel | Frontend deployment |

---

## Frontend Architecture

MergeMoney follows a modular, component-based architecture designed to improve maintainability, scalability, and code reusability.

```text
                  User
                    |
                    v
          React User Interface
                    |
                    v
       React Router & Protected Routes
                    |
                    v
          Application Components
                    |
          +---------+---------+
          |                   |
          v                   v
    Redux Store          Axios Client
          |                   |
          v                   v
     User State           REST APIs
                              |
                              v
                        Backend Server
                              |
                              v
                           Database
```

### Architecture Layers

- **Presentation Layer:** React components and Bootstrap.
- **Navigation Layer:** React Router DOM.
- **State Management Layer:** Redux Toolkit.
- **Communication Layer:** Axios and REST APIs.
- **Authorization Layer:** RBAC and protected routes.
- **Configuration Layer:** Environment variables and application configuration.
- **Deployment Layer:** Vercel.

---

## Application Workflow

1. Users register or authenticate using Google OAuth.
2. Authenticated users access their dashboard.
3. Users create expense groups and manage members.
4. Group members record shared expenses.
5. The application displays expense and payment information.
6. Users track outstanding balances and settlements.
7. Role-based permissions restrict unauthorized operations.
8. Users manage their profiles and subscription settings.

---

## Project Structure

```text
src/
├── components/
│   ├── addExpenseModal.jsx
│   ├── AppLayout.jsx
│   ├── ExpenseCard.jsx
│   ├── GroupCard.jsx
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── settlementSummary.jsx
│   └── errors/
│       └── UnauthorizedAccess.jsx
│
├── pages/
│   ├── Dashboard.jsx
│   ├── Groups.jsx
│   ├── GroupExpense.jsx
│   ├── Login.jsx
│   ├── Signup.jsx
│   ├── ManagePayments.jsx
│   ├── ManageUsers.jsx
│   ├── ManageSubscription.jsx
│   ├── ForgotPassword.jsx
│   └── Examples/
│
├── rbac/
│   ├── ProtectedRoute.jsx
│   └── userPermissions.js
│
├── redux/
│   └── user/
│       ├── action.js
│       └── reducer.js
│
├── config/
│   └── appConfig.js
│
├── styles/
│   └── custom.css
│
├── App.jsx
├── main.jsx
└── store.js
```

### Directory Responsibilities

| Directory/File | Responsibility |
|----------------|----------------|
| components/ | Reusable UI components |
| pages/ | Application pages |
| redux/ | Global state management |
| rbac/ | Authorization and permission checks |
| config/ | Application configuration |
| styles/ | Custom application styling |
| App.jsx | Application routing and structure |
| main.jsx | Application entry point |
| store.js | Redux store configuration |

---

## Getting Started

### Prerequisites

Before running the application, ensure you have:

- Node.js 22.12+ recommended.
- npm or yarn.
- Git.
- A code editor such as Visual Studio Code.
- A running MergeMoney backend server.
- Google OAuth credentials for Google authentication.

### Step 1: Clone the Repository

```bash
git clone https://github.com/Shivvvk/MergeMoney-Client.git
```

### Step 2: Navigate to the Project

```bash
cd MergeMoney-Client
```

Navigate to the directory containing `package.json` if the application is located inside a nested folder.

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env.local` file in the application directory.

```env
VITE_GOOGLE_CLIENT_ID=your_google_client_id
VITE_API_BASE_URL=http://localhost:5000
```

Verify the backend endpoint configuration in:

```text
src/config/appConfig.js
```

Ensure that the configured endpoint matches your running backend server. The API environment variable must also be referenced by the application configuration to take effect.

Never commit sensitive credentials or private environment files to GitHub.

### Step 5: Start the Development Server

```bash
npm run dev
```

The application will typically be available at:

```text
http://localhost:5173
```

---

## Available Scripts

| Command | Description |
|---------|-------------|
| npm install | Install project dependencies |
| npm run dev | Start the development server |
| npm run build | Generate a production build |
| npm run preview | Preview the production build |
| npm run lint | Check code quality using ESLint |

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Run ESLint

```bash
npm run lint
```

---

## Redux State Management

MergeMoney uses Redux Toolkit to manage global application state and maintain consistent user information across components.

### State Management Responsibilities

- User authentication status.
- User profile information.
- User roles and permissions.
- Session-related information.
- Shared user state across components.

### Redux Data Flow

```text
React Component
       |
       v
Dispatch Action
       |
       v
Redux Reducer
       |
       v
Updated Redux Store
       |
       v
React Component Re-renders
```

Redux reduces unnecessary prop drilling and provides centralized access to application state.

---

## Authentication and Security

The application integrates Google OAuth for authentication and uses protected routes to restrict access to authenticated users.

### Security Mechanisms

- Google OAuth authentication.
- Role-Based Access Control.
- Permission-based frontend navigation.
- Protected application routes.
- Unauthorized access handling.
- Environment-based configuration.

Frontend authorization improves the user experience, while the backend must independently validate authentication and permissions for protected API operations.

---

## API Integration

MergeMoney communicates with its backend server through HTTP requests using Axios.

### API Communication Workflow

```text
React Component
       |
       v
Axios HTTP Request
       |
       v
Backend REST API
       |
       v
Server Processing
       |
       v
API Response
       |
       v
Frontend State / UI Update
```

### API Responsibilities

- User authentication.
- Expense creation and retrieval.
- Group management.
- Payment management.
- User management.
- Subscription management.

The backend endpoint is configured in:

```text
src/config/appConfig.js
```

For backend implementation details, visit the [MergeMoney Server Repository](https://github.com/Shivvvk/MergeMoney-Server).

---

## Routing

React Router DOM provides client-side navigation between application pages.

The application includes pages for:

- Home
- Login
- Signup
- Dashboard
- Groups
- Group Expenses
- Manage Payments
- Manage Users
- Manage Subscription
- Forgot Password
- Unauthorized Access

Protected pages require authentication and appropriate permissions.

The complete route configuration can be found in:

```text
src/App.jsx
```

---

## Key Components

### AppLayout

Provides the main application layout and organizes shared interface elements.

### ExpenseCard

Displays individual expense information in a reusable card format.

### GroupCard

Displays group-related information and provides access to group activities.

### addExpenseModal

Provides an interface for recording new expenses.

### ProtectedRoute

Restricts access to application pages based on authentication and permission requirements.

### UnauthorizedAccess

Displays an appropriate message when a user attempts to access a restricted resource.

### Settlement Summary

Displays settlement-related financial information for shared expenses.

---

## Performance and Maintainability

The application follows development practices that support performance and maintainability:

- Reusable React components.
- Centralized state management.
- Modular project structure.
- Separation of configuration and application logic.
- Vite-based production build optimization.
- Consistent code quality using ESLint.
- Responsive layouts using Bootstrap.
- Organized routing and authorization logic.

---

## Deployment

The frontend application is deployed using Vercel.

**Live Application:** [https://merge-money-client.vercel.app](https://merge-money-client.vercel.app)

### Deployment Workflow

```text
Local Development
       |
       v
Git Commit
       |
       v
GitHub Repository
       |
       v
Vercel Build
       |
       v
Production Deployment
```

For a new deployment:

1. Push the frontend project to GitHub.
2. Import the repository into Vercel.
3. Configure the application root directory.
4. Select Vite as the framework preset.
5. Configure the required environment variables.
6. Set the build command to `npm run build`.
7. Set the output directory to `dist`.
8. Deploy the application.

---

## Technical Skills Demonstrated

This project demonstrates practical knowledge of:

- Full Stack Web Development.
- Component-based frontend architecture.
- React application development.
- JavaScript programming.
- Redux state management.
- REST API integration.
- Asynchronous HTTP operations.
- Google OAuth authentication.
- Role-Based Access Control.
- Responsive web development.
- Environment-based configuration.
- Git and GitHub version control.
- Cloud-based frontend deployment.

---

## Challenges and Solutions

| Challenge | Approach |
|-----------|----------|
| Managing shared user information | Centralized Redux store |
| Restricting unauthorized navigation | Protected routes and RBAC |
| Communicating with backend services | Axios and REST APIs |
| Maintaining consistent UI | Reusable React components |
| Managing application configuration | Dedicated configuration files |
| Supporting different screen sizes | Responsive Bootstrap layouts |
| Building production-ready assets | Vite build optimization |

---

## Troubleshooting

### Port Already in Use

If port 5173 is unavailable, Vite may automatically select another available port.

Alternatively:

```bash
npm run dev -- --port 3000
```

### Google OAuth Not Working

- Verify the Google Client ID.
- Check the authorized JavaScript origins in Google Cloud Console.
- Verify the environment variable configuration.
- Restart the development server after changing environment variables.

### API Connection Issues

- Ensure the backend server is running.
- Verify the configured API endpoint.
- Check backend CORS configuration.
- Inspect the browser Network and Console tabs.

### Dependency Installation Issues

Try reinstalling project dependencies:

```bash
npm install
```

Ensure that your Node.js version is compatible with the installed dependencies.

---

## Future Enhancements

- [ ] Advanced expense analytics.
- [ ] Interactive financial dashboards.
- [ ] Multi-currency support.
- [ ] Real-time notifications.
- [ ] Automated payment reminders.
- [ ] Export expense reports in PDF and CSV.
- [ ] Dark mode support.
- [ ] Progressive Web App support.
- [ ] Offline expense management.
- [ ] Additional payment integrations.
- [ ] Automated frontend testing.
- [ ] CI/CD quality checks.
- [ ] Mobile application development.

---

## Contributing

Contributions and suggestions are welcome.

1. Fork the repository.
2. Create a feature branch.

```bash
git checkout -b feature/new-feature
```

3. Make the required changes.
4. Run linting and test the application.

```bash
npm run lint
```

5. Commit your changes.

```bash
git commit -m "feat: add new functionality"
```

6. Push your feature branch.

```bash
git push origin feature/new-feature
```

7. Open a pull request.

---

## Development Guidelines

- Follow consistent naming conventions.
- Write clean and maintainable code.
- Prefer reusable components.
- Avoid committing sensitive credentials.
- Validate changes before deployment.
- Write meaningful commit messages.
- Keep project documentation updated.

---

## License

Refer to the repository's license file, if available, for licensing information.

---

## Connect

- **GitHub:** [Shivvvk](https://github.com/Shivvvk)
- **LinkedIn:** [LinkedIn Profile](https://linkedin.com/in/shiv-kumar7)

---

## Acknowledgements

- React
- Redux Toolkit
- Vite
- Bootstrap
- Google OAuth
- Axios
- Vercel
- Open-source developer community

---

If you find this project useful, consider giving the repository a star.

**MergeMoney — Simplifying Shared Expenses, One Group at a Time.**
