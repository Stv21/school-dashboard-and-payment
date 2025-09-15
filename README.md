# School Payment Portal - Full Stack Application

A comprehensive full-stack application for managing school payments and transactions. Built with modern technologies including NestJS, React, MongoDB, and Tailwind CSS.

## 🏗️ Project Structure

```
school-payment-portal/
├── school-payment-api/          # Backend API (NestJS)
│   ├── src/
│   │   ├── auth/               # JWT Authentication
│   │   ├── orders/             # Order management
│   │   ├── order-status/       # Order status tracking
│   │   ├── payment/            # Payment processing
│   │   ├── transactions/       # Transaction management
│   │   ├── users/              # User management
│   │   └── webhook/            # Webhook handling
│   └── README.md
├── school-payment-frontend/     # Frontend UI (React + Vite)
│   ├── src/
│   │   ├── components/         # Reusable components
│   │   ├── contexts/           # React contexts
│   │   ├── pages/              # Page components
│   │   ├── services/           # API integration
│   │   └── utils/              # Utility functions
│   └── README.md
└── README.md                   # This file
```

## 🚀 Features

### Backend API Features
- **JWT Authentication**: Secure user authentication
- **Payment Gateway Integration**: Connect with payment providers
- **MongoDB Integration**: Robust data storage with MongoDB Atlas
- **Webhook Support**: Handle payment gateway webhooks
- **Transaction Management**: Complete transaction lifecycle
- **RESTful APIs**: Well-structured API endpoints
- **Data Validation**: Comprehensive input validation
- **Error Handling**: Consistent error responses

### Frontend Features
- **Modern React**: Built with React 19.1.1 + Vite
- **Responsive Design**: Mobile-first approach
- **Dark Mode**: Complete theme toggle system
- **Advanced Filtering**: Multi-filter support with URL persistence
- **Real-time Search**: Instant transaction search
- **Pagination**: Efficient data loading
- **Enhanced UX**: Smooth animations and hover effects
- **Status Tracking**: Real-time transaction status updates

## 🛠️ Technology Stack

### Backend
- **NestJS**: Progressive Node.js framework
- **MongoDB**: NoSQL database with Mongoose ODM
- **JWT**: JSON Web Token authentication
- **Class Validator**: Input validation
- **Swagger**: API documentation

### Frontend
- **React 19.1.1**: Frontend library
- **Vite**: Build tool and development server
- **Tailwind CSS**: Utility-first CSS framework
- **React Router**: Client-side routing
- **Axios**: HTTP client
- **Heroicons**: Beautiful SVG icons

## 📋 Prerequisites

- **Node.js** (version 16 or higher)
- **npm** or **yarn** package manager
- **MongoDB Atlas** account (or local MongoDB)
- **Git** for version control

## 🔧 Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/Stv21/school-dashboard-and-payment.git
cd school-dashboard-and-payment
```

### 2. Backend Setup
```bash
cd school-payment-api
npm install
```

Create `.env` file in `school-payment-api/`:
```env
# Database
MONGODB_URI=mongodb+srv://your-connection-string

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=24h

# Payment Gateway
PG_KEY=edvtest01
API_KEY=your-payment-api-key
SCHOOL_ID=65b0e6293e9f76a9694d84b4

# App Configuration
PORT=3000
NODE_ENV=development
```

Start the backend:
```bash
npm run start:dev
```

### 3. Frontend Setup
```bash
cd ../school-payment-frontend
npm install
```

Create `.env` file in `school-payment-frontend/`:
```env
# API Configuration
VITE_API_BASE_URL=http://localhost:3000

# App Configuration
VITE_APP_NAME=School Payment Portal
VITE_APP_VERSION=1.0.0
```

Start the frontend:
```bash
npm run dev
```

### 4. Access the Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **API Documentation**: http://localhost:3000/api (when Swagger is configured)

## 📱 Application Pages

### 1. Dashboard
- Revenue and transaction statistics
- Today's summary with key metrics
- Recent transactions overview
- Responsive stat cards with growth indicators

### 2. Transactions Overview
- Complete transaction listing with pagination
- Advanced filtering (status, school, date range)
- Real-time search functionality
- Column sorting capabilities
- URL state persistence for shareable links

### 3. School Transactions
- School selection interface
- School-specific transaction filtering
- Paginated results for large datasets
- Detailed transaction information

### 4. Status Check
- Transaction status lookup by custom order ID
- Detailed transaction information display
- Copy-to-clipboard functionality
- Real-time status updates

## 🔗 API Endpoints

### Authentication
- `POST /auth/login` - User authentication
- `POST /auth/register` - User registration

### Transactions
- `GET /transactions` - Fetch all transactions (with pagination/filters)
- `GET /transactions/school/:schoolId` - Fetch school transactions
- `GET /transaction-status/:customOrderId` - Check transaction status

### Payments
- `POST /create-payment` - Create new payment
- `POST /webhook` - Handle payment webhooks

## 🎨 UI/UX Highlights

### Design Features
- **Clean Interface**: Modern, intuitive design
- **Responsive Layout**: Works on all screen sizes
- **Dark Mode**: System preference detection + manual toggle
- **Smooth Animations**: Enhanced hover effects and transitions
- **Loading States**: Elegant loading indicators
- **Error Handling**: User-friendly error messages

### Table Enhancements
- **Hover Effects**: Beautiful gradient animations on row hover
- **Sorting**: Click column headers to sort
- **Filtering**: Multiple filter options with clear states
- **Search**: Real-time search across all fields
- **Pagination**: Efficient navigation through large datasets

## 🚀 Deployment

### Backend Deployment (Heroku/Railway/DigitalOcean)
1. Build the application: `npm run build`
2. Set environment variables in your hosting platform
3. Deploy using your platform's deployment method

### Frontend Deployment (Netlify/Vercel/AWS Amplify)
1. Build the application: `npm run build`
2. Deploy the `dist` folder to your hosting platform
3. Configure environment variables for production API

## 📊 Performance Optimizations

- **Code Splitting**: Route-based lazy loading
- **Memoization**: React.memo for expensive components
- **Debounced Search**: Prevents excessive API calls
- **Efficient Pagination**: Loads data in chunks
- **Image Optimization**: Optimized assets and icons

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Comprehensive data validation
- **CORS Configuration**: Proper cross-origin resource sharing
- **Environment Variables**: Sensitive data protection
- **Sanitization**: SQL injection and XSS prevention

## 🧪 Testing

### Backend Testing
```bash
cd school-payment-api
npm run test
npm run test:e2e
```

### Frontend Testing
```bash
cd school-payment-frontend
npm run test
```

## 📈 Future Enhancements

- **Real-time Updates**: WebSocket integration
- **Export Functionality**: CSV/PDF export
- **Charts & Analytics**: Visual data representation
- **Multi-language Support**: i18n integration
- **PWA Features**: Offline support
- **Payment Gateway Expansion**: Additional payment providers

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **NestJS Team** for the excellent framework
- **React Team** for the powerful frontend library
- **Tailwind CSS** for the utility-first CSS framework
- **Heroicons** for the beautiful icon set

## 📞 Support

For support and questions:
- Create an issue in the GitHub repository
- Contact: [Your Email]
- Documentation: Check individual README files in each directory

---

**⭐ If you found this project helpful, please give it a star!**

## 🔗 Repository

- **GitHub**: https://github.com/Stv21/school-dashboard-and-payment
- **Frontend Demo**: [Deploy frontend to see live demo]
- **API Documentation**: [Deploy backend to see API docs]