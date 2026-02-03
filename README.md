# AI-Powered Handwritten Bill Management System

A production-grade full-stack application that digitizes handwritten bills using OCR and validates extracted data through autonomous AI agents.

## 🚀 Features

### Core Functionality
- **Handwritten Bill Digitization**: Upload images and extract structured data using OCR
- **Agentic AI Validation**: Multiple autonomous agents validate, correct, and improve data quality
- **Intelligent Workflow**: Auto-save high-confidence bills, flag uncertain data for review
- **Continuous Learning**: AI agents learn from user corrections to improve accuracy over time
- **Duplicate Detection**: Prevent duplicate bill uploads using image hashing and similarity analysis

### AI Agents
1. **OCR Confidence Agent**: Assigns confidence scores to extracted fields
2. **Error Detection Agent**: Validates calculations and detects formatting issues
3. **Learning Agent**: Applies learned corrections and improves accuracy
4. **Workflow Decision Agent**: Determines automation level based on confidence
5. **Duplicate Detection Agent**: Identifies repeated uploads

### User Interface
- **Modern SaaS Design**: Dark theme with clean card-based layouts
- **Responsive Dashboard**: Overview of bills, analytics, and system performance
- **Drag & Drop Upload**: Intuitive bill image upload with preview
- **Real-time Processing**: Live pipeline visualization and status updates
- **Advanced Analytics**: Sales trends, accuracy metrics, and business insights

## 🛠️ Technology Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT Authentication**
- **Tesseract.js** for OCR processing
- **Sharp** for image preprocessing
- **Multer** for file uploads

### Frontend
- **React 18** with Vite
- **Tailwind CSS** for styling
- **React Query** for state management
- **React Router** for navigation
- **Recharts** for analytics visualization
- **React Dropzone** for file uploads

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- Git

### Setup Instructions

1. **Clone the repository**
```bash
git clone <repository-url>
cd agentathonproject
```

2. **Install dependencies**
```bash
npm run install-all
```

3. **Configure environment variables**
```bash
# In server/.env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/bill_management
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
NODE_ENV=development
UPLOAD_PATH=../uploads
```

4. **Start MongoDB**
```bash
# If using local MongoDB
mongod
```

5. **Run the application**
```bash
# Development mode (runs both frontend and backend)
npm run dev

# Or run separately:
npm run server  # Backend on port 5000
npm run client  # Frontend on port 3000
```

## 🎯 Usage

### Getting Started
1. **Register/Login**: Create an account or sign in
2. **Upload Bills**: Drag and drop handwritten bill images
3. **Review Results**: Check AI-processed data and confidence scores
4. **Verify Data**: Correct any errors to improve future accuracy
5. **View Analytics**: Monitor business insights and AI performance

### API Endpoints

#### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

#### Bills
- `POST /api/bills/upload` - Upload and process bill
- `GET /api/bills` - Get user's bills with pagination
- `GET /api/bills/:id` - Get specific bill
- `PUT /api/bills/:id/verify` - Update/verify bill data
- `DELETE /api/bills/:id` - Delete bill

#### Analytics
- `GET /api/analytics/dashboard` - Dashboard overview
- `GET /api/analytics/sales` - Sales trends and top items
- `GET /api/analytics/accuracy` - AI accuracy metrics

## 🤖 AI Agent System

### Processing Pipeline
1. **Image Upload** → OCR Processing → Agent Analysis → Status Decision
2. **Duplicate Detection** → Early rejection if duplicate found
3. **Confidence Analysis** → Field-level confidence scoring
4. **Error Detection** → Calculation validation and correction
5. **Learning Application** → Apply historical corrections
6. **Workflow Decision** → Auto-save vs. manual review

### Agent Configuration
- **Confidence Threshold**: 0.8 (adjustable)
- **Auto-save Threshold**: 0.85
- **Review Threshold**: 0.6
- **Duplicate Similarity**: 0.85

## 📊 Analytics & Insights

### Dashboard Metrics
- Total bills processed
- Revenue tracking
- Average bill amounts
- Auto-save success rate
- Processing accuracy

### Business Intelligence
- Daily/weekly/monthly sales trends
- Top-selling items analysis
- Accuracy improvement over time
- Common correction patterns

## 🔒 Security Features

- **JWT Authentication** with 7-day expiration
- **Password Hashing** using bcrypt
- **File Upload Validation** (type, size limits)
- **API Rate Limiting** (recommended for production)
- **Input Sanitization** and validation

## 🚀 Production Deployment

### Environment Setup
1. Set production environment variables
2. Configure MongoDB Atlas or production database
3. Set up file storage (AWS S3, Google Cloud Storage)
4. Configure reverse proxy (Nginx)
5. Set up SSL certificates
6. Configure monitoring and logging

### Performance Optimization
- Image compression and optimization
- Database indexing for queries
- Caching for frequently accessed data
- CDN for static assets
- Load balancing for high traffic

## 🧪 Testing

```bash
# Run backend tests
cd server && npm test

# Run frontend tests
cd client && npm test
```

## 📝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For issues and questions:
1. Check the documentation
2. Search existing issues
3. Create a new issue with detailed information

## 🔮 Future Enhancements

- Multi-language OCR support
- Mobile app development
- Advanced ML models for better accuracy
- Integration with accounting software
- Batch processing capabilities
- Advanced reporting features