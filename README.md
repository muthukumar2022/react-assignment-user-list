# User Management System

A React application for viewing and managing users fetched from the JSONPlaceholder API.

## Features

- ✅ Fetch user data from https://jsonplaceholder.typicode.com/users
- ✅ Display users in a sortable table with Name, Email, Phone, and Company Name
- ✅ Search functionality to filter users by name in real-time
- ✅ User details modal showing complete information including address and company details
- ✅ Responsive design that works on mobile and desktop
- ✅ Clean and modern UI with smooth animations

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

The application will open automatically at `http://localhost:3000`

### Building for Production

```bash
npm run build
```

## Project Structure

```
src/
├── App.jsx                 # Main app component with state management
├── main.jsx               # Entry point
├── index.css              # Global styles
├── components/
│   ├── UserTable.jsx      # User table display component
│   ├── UserTable.css      # Table styles (in App.css)
│   ├── SearchBar.jsx      # Search input component
│   ├── SearchBar.css      # Search bar styles
│   ├── UserModal.jsx      # User details modal
│   └── UserModal.css      # Modal styles
```

## How to Use

1. **View Users**: The application automatically loads all users on startup
2. **Search**: Type in the search box to filter users by name (case-insensitive)
3. **View Details**: Click any row in the table to open a modal with full user details
4. **Close Modal**: Click the X button or outside the modal to close it

## Technologies Used

- React 18
- Vite (build tool)
- CSS3 (with animations and responsive design)
- Fetch API
- JSONPlaceholder API

## API Information

The application fetches data from:

- Endpoint: `https://jsonplaceholder.typicode.com/users`
- Returns: Array of 10 users with complete contact and company information
