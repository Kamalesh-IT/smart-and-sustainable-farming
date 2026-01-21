# 🌱 Smart and Sustainable Farming

A comprehensive React-based website designed to empower farmers with modern agricultural knowledge, sustainable practices, and cutting-edge farming technologies.

## 🎯 Features

- **📚 Crop Learning Hub**: Detailed guides for 12+ crops including soil requirements, water needs, fertilizers, climate conditions, pest control, and harvesting tips
- **⚙️ Technology Hub**: Information about 12 modern farming technologies like IoT sensors, drones, smart irrigation, AI monitoring, and more
- **🌦️ Weather Information**: Real-time weather data with farming advice based on current conditions (OpenWeatherMap API integration)
- **🏛️ Government Schemes**: Comprehensive list of 10+ Indian government schemes for farmers with eligibility and application details
- **💰 Market Prices**: Daily crop prices across different markets with filtering by crop and region
- **🌍 Sustainability Tips**: Eco-friendly farming practices including water conservation, crop rotation, organic farming, and renewable energy
- **📰 Blog & News**: 12+ articles on modern agriculture, innovations, and best practices with pagination
- **💬 Community Forum**: Platform for farmers to share experiences, ask questions, and learn from each other
- **❓ FAQ Section**: 15+ frequently asked questions with accordion-style answers
- **🗣️ Feedback System**: Star rating and feedback form with local state management
- **👥 About Us**: Mission, vision, team information, and impact statistics
- **📧 Contact Page**: Easy communication with support team and social media integration
- **🔍 Search & Filter**: Find crops and information quickly with intuitive search and category filters
- **📱 Fully Responsive**: Mobile-friendly design that works seamlessly on all devices

## 🛠️ Technologies Used

- **React 19.2.0**: Modern UI library
- **React Router DOM 6.22.0**: Client-side routing
- **Tailwind CSS 3.4.1**: Utility-first CSS framework
- **PostCSS & Autoprefixer**: CSS processing

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Navigation bar with mobile menu
│   ├── Footer.jsx          # Footer with links and social media
│   ├── HeroSection.jsx     # Homepage hero section
│   ├── CropCard.jsx        # Reusable crop card component
│   ├── TechCard.jsx        # Reusable technology card component
│   └── NewsCard.jsx        # Reusable news/blog card component
├── pages/
│   ├── Home.jsx            # Landing page
│   ├── CropLearning.jsx    # Crop guides with search/filter (12 crops)
│   ├── TechnologyHub.jsx   # Modern farming technologies (12 items)
│   ├── Sustainability.jsx  # Sustainable farming practices (6 practices)
│   ├── WeatherInfo.jsx     # Weather information with API integration
│   ├── GovernmentSchemes.jsx # Government schemes (10 schemes)
│   ├── MarketPrices.jsx    # Market prices with filtering
│   ├── Community.jsx       # Discussion forum
│   ├── Blog.jsx            # Blog/news articles (12 articles)
│   ├── AboutUs.jsx         # About page with mission/vision
│   ├── FAQ.jsx             # FAQ with accordion (15 questions)
│   ├── Feedback.jsx        # Feedback form with star rating
│   └── Contact.jsx         # Contact form
├── App.js                  # Main app with routing
└── index.css               # Global styles with Tailwind
```

## 🚀 Getting Started

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd smart-and-sustainable-farming
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📜 Available Scripts

### `npm start`

Runs the app in development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

## 🎨 Design Features

- **Green Theme**: Professional green color palette representing agriculture and sustainability
- **Responsive Design**: Mobile-first approach with breakpoints for all screen sizes
- **Interactive Elements**: Hover effects, smooth transitions, and intuitive navigation
- **Accessibility**: Semantic HTML and ARIA labels for better accessibility
- **Modern UI**: Clean, professional design with card-based layouts

## 📱 Pages Overview

### 🏠 Home
- Hero section with call-to-action buttons
- Introduction to smart farming concepts
- Benefits showcase (Sustainability, Efficiency, Profitability)
- Technology overview with icons

### 🌾 Crop Learning
- 12 crop guides (Rice, Wheat, Tomato, Maize, Potato, Cotton, Sugarcane, Banana, Mango, Onion, Chili, Cabbage)
- Search functionality
- Category filtering (Grains, Vegetables, Fruits, Cash Crops)
- Detailed information for each crop (soil, water, fertilizer, climate, pest control, harvesting)

### ⚙️ Technology Hub
- 12 modern farming technologies
- Benefits and use cases for each technology
- External learning resources
- Visual cards with hover effects

### 🌦️ Weather Information
- Real-time weather data via OpenWeatherMap API
- Temperature, humidity, wind speed, pressure
- Farming advice based on current weather
- Sunrise/sunset times and visibility

### 🏛️ Government Schemes
- 10 government schemes for farmers
- Eligibility criteria for each scheme
- Benefits and application links
- Category filtering
- Helpline information

### 💰 Market Prices
- 20+ crop prices across different markets
- Filter by crop and region
- Price trends (up/down indicators)
- Responsive table and card views
- Market insights

### 🌍 Sustainability
- 6 sustainable farming practices
- "Did You Know?" facts section
- Environmental, economic, and social benefits
- Step-by-step action guide

### 📰 Blog & News
- 12 articles on modern agriculture
- Category filtering
- Pagination (6 articles per page)
- Featured article section
- Newsletter subscription

### 💬 Community
- Discussion forum interface
- Post creation form
- Category filtering
- Community guidelines
- Reply counts

### 👥 About Us
- Mission and vision statements
- Team member profiles
- Core values
- Impact statistics
- What we offer section

### ❓ FAQ
- 15 frequently asked questions
- Accordion-style interface
- Category filtering
- Quick help resources

### 🗣️ Feedback
- Star rating system (1-5 stars)
- Feedback form with validation
- Recent feedback display
- Feedback statistics

### 📧 Contact
- Contact form with validation
- Contact information
- Social media links
- Success message on submission

## 🔧 Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:
```javascript
theme: {
  extend: {
    colors: {
      primary: { /* your colors */ }
    }
  }
}
```

### Content
- Crop data: Edit `src/pages/CropLearning.jsx`
- Technologies: Edit `src/pages/TechnologyHub.jsx`
- Sustainability tips: Edit `src/pages/Sustainability.jsx`

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built with ❤️ for farmers worldwide

---

**Note**: This is a frontend-only application. For full functionality including data persistence, you'll need to integrate a backend API.
