import { Routes, Route } from 'react-router-dom';

// Layouts
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import AdminLayout from './components/layout/AdminLayout';

// Public Pages
import HomePage from './pages/HomePage';
import CarsPage from './pages/CarsPage';
import CarDetailPage from './pages/CarDetailPage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import SellYourCarPage from './pages/SellYourCarPage';
import ContactPage from './pages/ContactPage';
import FAQPage from './pages/FAQPage';

// Admin Pages
import AdminLoginPage from './admin/AdminLoginPage';
import AdminDashboard from './admin/AdminDashboard';
import AdminCarsPage from './admin/AdminCarsPage';
import AdminCarFormPage from './admin/AdminCarFormPage';
import AdminMessagesPage from './admin/AdminMessagesPage';
import AdminSellRequestsPage from './admin/AdminSellRequestsPage';

// Context & Auth
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import ProtectedRoute from './components/admin/ProtectedRoute';

// Shared
import WhatsAppButton from './components/shared/WhatsAppButton';
import { siteConfig } from './config/siteConfig';

const PublicLayout = ({ children }) => (
  <div className="flex flex-col min-h-screen">
    <Navbar />
    <div className="flex-grow">
      {children}
    </div>
    <WhatsAppButton />
    <Footer />
  </div>
);

function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<PublicLayout><HomePage /></PublicLayout>} />
          <Route path="/cars" element={<PublicLayout><CarsPage /></PublicLayout>} />
          <Route path="/cars/:id" element={<PublicLayout><CarDetailPage /></PublicLayout>} />
          <Route path="/about" element={<PublicLayout><AboutPage /></PublicLayout>} />
          <Route path="/services" element={<PublicLayout><ServicesPage /></PublicLayout>} />
          <Route path="/sell-your-car" element={<PublicLayout><SellYourCarPage /></PublicLayout>} />
          <Route path="/contact" element={<PublicLayout><ContactPage /></PublicLayout>} />
          <Route path="/faq" element={<PublicLayout><FAQPage /></PublicLayout>} />

          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
            <Route index element={<AdminDashboard />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="cars" element={<AdminCarsPage />} />
            <Route path="cars/new" element={<AdminCarFormPage />} />
            <Route path="cars/edit/:id" element={<AdminCarFormPage />} />
            <Route path="messages" element={<AdminMessagesPage />} />
            <Route path="sell-requests" element={<AdminSellRequestsPage />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={
            <PublicLayout>
              <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
                <h1 className="text-6xl font-bold text-dark mb-4">404</h1>
                <p className="text-xl text-gray-600 mb-8">Aradığınız sayfa bulunamadı.</p>
                <a href="/" className="btn-primary">Ana Sayfaya Dön</a>
              </div>
            </PublicLayout>
          } />
        </Routes>
      </AuthProvider>
    </ToastProvider>
  );
}

export default App;
