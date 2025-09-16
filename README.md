# Planets Management - Angular Frontend Test

A modern, responsive Angular application for managing information about planets with a beautiful Material Design interface.

## 🚀 Features

### Landing Page
- **Grid and Table View Toggle**: Switch between card grid layout and data table
- **Search & Filter**: Search planets by name, color, or description
- **Sortable Columns**: Sort by planet name, color, radius, and distance
- **Pagination**: Navigate through large datasets efficiently
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile

### Planet Management
- **Create Planets**: Add new planets with comprehensive forms
- **Edit Planets**: Modify existing planet information
- **Delete Planets**: Remove planets with confirmation dialogs
- **View Details**: Navigate to dedicated planet detail pages

### User Experience
- **Confirmation Dialogs**: Double-check all create, edit, and delete actions
- **Real-time Validation**: Form validation with helpful error messages
- **Loading States**: Visual feedback during API operations
- **Success/Error Notifications**: Toast messages for user feedback
- **Image Support**: Upload and display planet images

## 🛠️ Technology Stack

- **Frontend**: Angular 18.2.0
- **UI Framework**: Angular Material 18.2.0
- **Styling**: SCSS with responsive design
- **State Management**: RxJS Observables
- **HTTP Client**: Angular HttpClient
- **Routing**: Angular Router with lazy loading support

## 📁 Project Structure

```
client/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── confirmation-dialog/          # Confirmation popup component
│   │   │   ├── planet-details/              # Single planet detail view
│   │   │   ├── planet-form-dialog/          # Create/edit planet form
│   │   │   └── planets-list/                # Main landing page
│   │   ├── models/
│   │   │   └── planet.interface.ts          # TypeScript interfaces
│   │   ├── services/
│   │   │   └── planet.service.ts            # API service layer
│   │   ├── app.component.ts                 # Root component
│   │   ├── standalone components            # Main module
│   │   └── app-routing.module.ts            # Application routing
│   ├── styles.scss                          # Global styles
│   └── index.html                           # Main HTML file
├── angular.json                             # Angular CLI configuration
└── package.json                             # Dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- Angular CLI (v18 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd eryceag-frontend-test
   ```

2. **Install dependencies**
   ```bash
   # Install backend dependencies
   cd planets-api
   npm install
   
   # Install frontend dependencies
   cd ../client
   npm install
   ```

3. **Start the application**
   ```bash
   # Terminal 1: Start backend API and frontend
   ./run.app.sh
   ```

4. **Open your browser**
   - Frontend: http://localhost:4200
   - Backend API: http://localhost:3000

## 🔧 API Endpoints

The application integrates with the following backend endpoints:

| Method | Endpoint | Description | Content-Type |
|--------|----------|-------------|--------------|
| `GET` | `/api/planets` | Retrieve all planets | - |
| `GET` | `/api/planets/{id}` | Retrieve a single planet | - |
| `POST` | `/api/planets` | Create a planet | form-data |
| `PUT` | `/api/planets/{id}` | Update a planet | form-data |
| `DELETE` | `/api/planets/{id}` | Delete a planet | - |
| `GET` | `/api/planets/reload` | Reload planet data | - |

## 🎨 UI Components

### Planets List (Landing Page)
- **Header Section**: Title, search bar, create button, view toggle
- **Grid View**: Card-based layout with planet images and key information
- **Table View**: Sortable data table with pagination
- **Search & Filter**: Real-time search with debounced input
- **Action Buttons**: View, edit, and delete for each planet

### Planet Form Dialog
- **Form Fields**: Name, color, radius, distances, description
- **Validation**: Required fields, minimum lengths, positive numbers
- **File Upload**: Optional planet image upload
- **Color Picker**: Dropdown with predefined color options
- **Responsive Layout**: Adapts to different screen sizes

### Planet Details Page
- **Hero Section**: Large planet image with color indicator
- **Information Display**: Comprehensive planet details
- **Action Buttons**: Edit and delete with confirmation
- **Navigation**: Back to list button
- **Responsive Grid**: Adapts layout for different screen sizes

### Confirmation Dialogs
- **Clear Messaging**: Specific messages for each action type
- **Action Buttons**: Confirm and cancel with appropriate styling
- **Color Coding**: Different colors for different action types

## 📱 Responsive Design

The application is fully responsive and includes:

- **Mobile-First Approach**: Optimized for small screens
- **Flexible Grid System**: Adapts to different viewport sizes
- **Touch-Friendly Interface**: Appropriate button sizes and spacing
- **Progressive Enhancement**: Core functionality works on all devices

## 🧪 Testing

The application includes:

- **Unit Tests**: Component and service testing
- **E2E Tests**: End-to-end user journey testing
- **Linting**: ESLint and Prettier for code quality
- **Type Safety**: Full TypeScript implementation

## 🚀 Deployment

### Build for Production
```bash
cd client
ng build --configuration production
```

