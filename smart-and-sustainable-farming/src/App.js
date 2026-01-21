import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import Home from './pages/Home';
import CropLearning from './pages/CropLearning';
import TechnologyHub from './pages/TechnologyHub';
import Sustainability from './pages/Sustainability';
import WeatherInfo from './pages/WeatherInfo';
import GovernmentSchemes from './pages/GovernmentSchemes';
import MarketPrices from './pages/MarketPrices';
import Community from './pages/Community';
import Blog from './pages/Blog';
import AboutUs from './pages/AboutUs';
import FAQ from './pages/FAQ';
import Feedback from './pages/Feedback';
import Contact from './pages/Contact';
import OrganicFarming from './pages/OrganicFarming';
import SoilManagement from './pages/SoilManagement';
import PestControl from './pages/PestControl';
import SmartIrrigation from './pages/SmartIrrigation';
import SmartMachinery from './pages/SmartMachinery';
import Tutorials from './pages/Tutorials';
import SuccessStories from './pages/SuccessStories';
import TrainingPrograms from './pages/TrainingPrograms';
import ECommerce from './pages/ECommerce';
import AnalyticsDashboard from './pages/AnalyticsDashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import AIRecommendations from './pages/AIRecommendations';
import IoTDashboard from './pages/IoTDashboard';
import FinancialSupport from './pages/FinancialSupport';
import Profile from './pages/Profile';
import ResearchUpdates from './pages/ResearchUpdates';
import Events from './pages/Events';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import Careers from './pages/Careers';
import FeedbackAnalytics from './pages/FeedbackAnalytics';

function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/crops" element={<CropLearning />} />
            <Route path="/technology" element={<TechnologyHub />} />
            <Route path="/sustainability" element={<Sustainability />} />
            <Route path="/weather" element={<WeatherInfo />} />
            <Route path="/schemes" element={<GovernmentSchemes />} />
            <Route path="/market" element={<MarketPrices />} />
            <Route path="/community" element={<Community />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/organic-farming" element={<OrganicFarming />} />
            <Route path="/soil-management" element={<SoilManagement />} />
            <Route path="/pest-control" element={<PestControl />} />
            <Route path="/smart-irrigation" element={<SmartIrrigation />} />
            <Route path="/smart-machinery" element={<SmartMachinery />} />
            <Route path="/tutorials" element={<Tutorials />} />
            <Route path="/success-stories" element={<SuccessStories />} />
            <Route path="/training" element={<TrainingPrograms />} />
            <Route path="/shop" element={<ECommerce />} />
            <Route path="/analytics" element={<AnalyticsDashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/ai-recommendations" element={<AIRecommendations />} />
            <Route path="/iot-dashboard" element={<IoTDashboard />} />
            <Route path="/financial-support" element={<FinancialSupport />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/research" element={<ResearchUpdates />} />
            <Route path="/events" element={<Events />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/feedback-analytics" element={<FeedbackAnalytics />} />
          </Routes>
        </main>
        <Footer />
        <ChatBot />
        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;
