# 🎯 Lost & Found Community Portal

A modern, premium Lost & Found platform built with React, Node.js, and MongoDB. Connect with your community to find lost items and help others recover their belongings.

## ✨ Features

### 🎨 Premium UI/UX
- **Modern Design**: Glassmorphism effects, smooth animations, and premium styling
- **Dark Mode**: Toggle between light and dark themes
- **Responsive**: Fully responsive design for all devices
- **Animations**: Framer Motion animations for smooth interactions
- **Hover Effects**: Interactive hover states and micro-animations

### 🔐 Authentication & User Management
- **Secure Authentication**: JWT-based authentication with bcrypt password hashing
- **User Profiles**: Complete user profiles with avatar uploads
- **Profile Management**: Edit profile information and preferences
- **User Statistics**: Track user activity and success rates

### 📱 Real-time Features
- **WebSocket Chat**: Real-time messaging between users
- **Live Notifications**: Instant notifications for new items and messages
- **Typing Indicators**: Real-time typing indicators in chat
- **Online Status**: User online/offline status

### 🗺️ Location-Based Features
- **Geolocation**: GPS coordinates for precise item locations
- **Nearby Search**: Find items within specified radius
- **City-based Filtering**: Filter items by city
- **Location Validation**: Automatic location validation

### 📸 Image Management
- **Cloudinary Integration**: Cloud-based image storage and optimization
- **Multiple Images**: Support for up to 5 images per item
- **Drag & Drop**: Easy image upload with drag & drop interface
- **Image Optimization**: Automatic image compression and resizing

### 🔍 Advanced Search & Filtering
- **Smart Search**: Full-text search across titles and descriptions
- **Category Filtering**: Filter by item categories
- **Status Filtering**: Filter by lost/found status
- **Date Range**: Filter by date ranges
- **Distance Filtering**: Filter by distance from user location

### 💬 Community Features
- **Comments System**: Comment on items with real-time updates
- **User Ratings**: Rate and review other users
- **Community Dashboard**: Overview of community activity
- **Item Sharing**: Share items with other users

### 📊 Dashboard & Analytics
- **User Dashboard**: Personal dashboard with statistics
- **Activity Tracking**: Track user activity and engagement
- **Success Metrics**: Monitor item recovery success rates
- **Recent Activity**: View recent community activity

## 🚀 Tech Stack

### Frontend
- **React 19**: Latest React with hooks and modern patterns
- **Vite**: Fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library for smooth interactions
- **Lucide React**: Beautiful icon library
- **React Router**: Client-side routing
- **Axios**: HTTP client for API calls
- **Socket.io Client**: Real-time communication
- **React Dropzone**: File upload with drag & drop
- **React Hot Toast**: Toast notifications

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **Socket.io**: Real-time bidirectional communication
- **JWT**: JSON Web Tokens for authentication
- **bcryptjs**: Password hashing
- **Cloudinary**: Cloud image management
- **Multer**: File upload handling
- **Helmet**: Security middleware
- **Rate Limiting**: API rate limiting
- **CORS**: Cross-origin resource sharing

## 📦 Installation

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or cloud)
- Cloudinary account (for image uploads)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd lostfound
```

### 2. Install Dependencies

#### Frontend
```bash
cd client
npm install
```

#### Backend
```bash
cd server
npm install
```

### 3. Environment Setup

#### Backend Environment Variables
Copy `server/env.example` to `server/.env` and fill in your values:

```bash
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
MONGO_URI=mongodb://localhost:27017/lostfound

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
CLOUDINARY_API_KEY=your-cloudinary-api-key
CLOUDINARY_API_SECRET=your-cloudinary-api-secret

# Client URL
CLIENT_URL=http://localhost:5173
```

### 4. Start the Application

#### Development Mode
```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm run dev
```

#### Production Mode
```bash
# Build frontend
cd client
npm run build

# Start backend
cd server
npm start
```

## 🗂️ Project Structure

```
lostfound/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── api.js         # API configuration
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # App entry point
│   ├── public/            # Static assets
│   └── package.json       # Frontend dependencies
├── server/                # Backend Node.js application
│   ├── config/           # Configuration files
│   ├── middleware/       # Express middleware
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── server.js         # Server entry point
│   └── package.json      # Backend dependencies
└── README.md             # Project documentation
```

## 🔧 Configuration

### Cloudinary Setup
1. Create a Cloudinary account at [cloudinary.com](https://cloudinary.com)
2. Get your cloud name, API key, and API secret
3. Add them to your `.env` file

### MongoDB Setup
1. Install MongoDB locally or use MongoDB Atlas
2. Create a database named `lostfound`
3. Update the `MONGO_URI` in your `.env` file

### JWT Secret
Generate a secure JWT secret:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

## 🚀 Deployment

### Frontend Deployment (Vercel/Netlify)
1. Build the frontend: `npm run build`
2. Deploy the `dist` folder to your hosting platform
3. Set environment variables for API URL

### Backend Deployment (Heroku/Railway)
1. Set up your hosting platform
2. Configure environment variables
3. Deploy the server folder
4. Set up MongoDB connection

## 📱 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Items
- `GET /api/items` - Get all items with filters
- `POST /api/items` - Create new item
- `GET /api/items/:id` - Get single item
- `PUT /api/items/:id` - Update item
- `DELETE /api/items/:id` - Delete item
- `POST /api/items/:id/images` - Upload item images

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `POST /api/users/profile/avatar` - Upload profile picture
- `GET /api/users/stats` - Get user statistics

### Chat
- `GET /api/chat/conversations` - Get user conversations
- `POST /api/chat/conversations` - Create conversation
- `GET /api/chat/conversations/:id/messages` - Get messages
- `POST /api/chat/conversations/:id/messages` - Send message

### Comments
- `GET /api/comments/:itemId` - Get item comments
- `POST /api/comments/:itemId` - Add comment

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt password encryption
- **Rate Limiting**: API rate limiting to prevent abuse
- **CORS Protection**: Cross-origin resource sharing protection
- **Input Validation**: Comprehensive input validation
- **File Upload Security**: Secure file upload with validation
- **Helmet Security**: Security headers middleware

## 🎨 Customization

### Styling
- Modify `client/src/index.css` for global styles
- Update `client/tailwind.config.js` for theme customization
- Edit component styles in individual component files

### Features
- Add new routes in `server/routes/`
- Create new models in `server/models/`
- Add new components in `client/src/components/`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the code comments

## 🔮 Future Features

- [ ] Email notifications
- [ ] SMS notifications
- [ ] Push notifications
- [ ] Advanced analytics
- [ ] Premium features
- [ ] Mobile app
- [ ] AI-powered item matching
- [ ] Blockchain integration
- [ ] Multi-language support
- [ ] Advanced reporting

---

**Built with ❤️ for the community**
