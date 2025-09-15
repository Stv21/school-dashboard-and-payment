# School Payment Portal - Frontend

A responsive React-based frontend application for managing school payments and transactions. Built with React, Vite, Tailwind CSS, and integrates with the School Payment API.

## 🚀 Features

### Core Features
- **Dashboard**: Overview of payment transactions and analytics
- **Transactions Overview**: Paginated and searchable list of all transactions with advanced filtering
- **School Transactions**: View transactions filtered by specific schools
- **Transaction Status Check**: Check payment status using custom order ID
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

### Advanced Features
- **URL Persistence**: Filter states and pagination are persisted in URL for sharing and bookmarking
- **Real-time Search**: Instant search across transactions
- **Multi-Filter Support**: Filter by status, school, date range
- **Column Sorting**: Sort transactions by various fields (amount, date, status, etc.)
- **Enhanced Table Hover Effects**: Beautiful hover animations inspired by modern design
- **Loading States**: Smooth loading indicators for better UX
- **Error Handling**: Comprehensive error handling with retry mechanisms

## 🛠️ Technology Stack

- **React 19.1.1**: Frontend framework
- **Vite 7.1.2**: Build tool and development server
- **Tailwind CSS 4.1.13**: Utility-first CSS framework
- **React Router DOM 7.9.1**: Client-side routing
- **Axios 1.12.2**: HTTP client for API calls
- **Heroicons**: Beautiful SVG icons
- **Lucide React**: Additional icon library

## 📋 Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager
- School Payment API backend running (default: http://localhost:3000)

## 🔧 Installation & Setup

1. **Clone and navigate to the project**:
   ```bash
   cd school-payment-frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Environment Configuration**:
   Create a `.env` file in the root directory:
   ```env
   # API Configuration
   VITE_API_BASE_URL=http://localhost:3000
   
   # App Configuration
   VITE_APP_NAME=School Payment Portal
   VITE_APP_VERSION=1.0.0
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   ```

5. **Access the application**:
   Open your browser and navigate to `http://localhost:5173`

## 🏗️ Build & Deployment

### Development Build
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Linting
```bash
npm run lint
```

## 📱 Application Structure

```
src/
├── components/          # Reusable UI components
│   └── Layout.jsx      # Main layout with navigation
├── contexts/           # React contexts
│   └── ThemeContext.jsx # Dark/light theme management
├── pages/              # Page components
│   ├── Dashboard.jsx          # Main dashboard
│   ├── TransactionsOverview.jsx # All transactions with filters
│   ├── SchoolTransactions.jsx  # School-specific transactions
│   └── StatusCheck.jsx        # Transaction status lookup
├── services/           # API integration
│   └── api.js         # Axios configuration and API endpoints
├── utils/             # Utility functions
│   └── index.js       # Helper functions (formatting, etc.)
└── App.jsx            # Main app component with routing
```

## 🔗 API Integration

The frontend integrates with the following backend endpoints:

- `GET /transactions` - Fetch all transactions with pagination and filters
- `GET /transactions/school/:schoolId` - Fetch transactions by school
- `GET /transaction-status/:customOrderId` - Check transaction status

### API Configuration
Configure the backend URL in the `.env` file:
```env
VITE_API_BASE_URL=http://localhost:3000
```

## 🎨 UI/UX Features

### Navigation
- Responsive sidebar navigation
- Mobile-friendly hamburger menu
- Active route highlighting
- Dark mode toggle in header

### Tables
- **Enhanced Hover Effects**: Beautiful gradient hover animations
- **Responsive Design**: Horizontal scrolling on mobile
- **Loading States**: Skeleton loading animations
- **Empty States**: Informative messages when no data

### Filtering & Search
- **Real-time Search**: Instant search across all fields
- **Advanced Filters**: Status, school, date range filtering
- **URL Persistence**: Shareable URLs with filter states
- **Filter Reset**: One-click filter clearing

### Dark Mode
- **System Preference Detection**: Automatically detects user's system theme
- **Manual Toggle**: Easy theme switching
- **Persistent**: Remembers user preference in localStorage
- **Smooth Transitions**: Animated theme transitions

## 🔧 Customization

### Theme Colors
Modify theme colors in `tailwind.config.js`:
```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
          // ... more colors
        }
      }
    }
  }
}
```

### API Endpoints
Add new endpoints in `src/services/api.js`:
```javascript
export const newAPI = {
  getData: () => api.get('/new-endpoint'),
  postData: (data) => api.post('/new-endpoint', data),
};
```

## 📊 Performance Optimizations

- **Code Splitting**: Automatic route-based code splitting
- **Lazy Loading**: Components loaded on demand
- **Memoization**: React.memo for expensive components
- **Debounced Search**: Prevents excessive API calls
- **Pagination**: Efficient data loading with pagination

## 🐛 Troubleshooting

### Common Issues

1. **API Connection Error**:
   - Ensure backend is running on the configured port
   - Check CORS configuration in backend
   - Verify `.env` file configuration

2. **Dark Mode Not Working**:
   - Ensure Tailwind CSS is properly configured
   - Check if `dark` class is being applied to `<html>` element

3. **Routes Not Working**:
   - Verify React Router is properly configured
   - Check if BrowserRouter is wrapping the app

## 📈 Future Enhancements

- **Real-time Updates**: WebSocket integration for live transaction updates
- **Export Functionality**: Export transactions to CSV/PDF
- **Charts & Analytics**: Visual analytics with Chart.js or D3
- **Multi-language Support**: i18n integration
- **PWA Features**: Offline support and push notifications

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support and questions:
- Create an issue in the GitHub repository
- Contact the development team

---

**Note**: This frontend is designed to work with the School Payment API backend. Ensure the backend is properly configured and running before using this application.
