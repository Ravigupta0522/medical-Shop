import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import HomePage from '../pages/customer/HomePage';
import AllMedicinesPage from '../pages/products/AllMedicinesPage';
import CategoriesPage from '../pages/products/CategoriesPage';
import ProductDetailsPage from '../pages/products/ProductDetailsPage';
import SearchResultsPage from '../pages/products/SearchResultsPage';
import ShoppingCartPage from '../pages/orders/ShoppingCartPage';
import CheckoutPage from '../pages/orders/CheckoutPage';
import PrescriptionSubmissionPage from '../pages/orders/PrescriptionSubmissionPage';
import OrderConfirmationPage from '../pages/orders/OrderConfirmationPage';
import TrackOrderPage from '../pages/orders/TrackOrderPage';
import AboutUsPage from '../pages/customer/AboutUsPage';
import OurServicesPage from '../pages/customer/OurServicesPage';
import GalleryPage from '../pages/customer/GalleryPage';
import ContactUsPage from '../pages/customer/ContactUsPage';
import StoreLocationPage from '../pages/customer/StoreLocationPage';
import CustomerLoginPage from '../pages/account/CustomerLoginPage';
import CustomerRegistrationPage from '../pages/account/CustomerRegistrationPage';
import MyAccountPage from '../pages/account/MyAccountPage';
import MyOrdersPage from '../pages/orders/MyOrdersPage';
import FaqPage from '../pages/customer/FaqPage';
import RoutePlaceholderPage from '../pages/customer/RoutePlaceholderPage';
import NotFoundPage from '../pages/customer/NotFoundPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default function AppRoutes() {
  return (
    <>
      <ScrollManager />
      <Routes>
      <Route path="/" element={<HomePage />} />

      <Route path="/products" element={<AllMedicinesPage />} />
      <Route path="/categories" element={<CategoriesPage />} />
      <Route path="/products/:id" element={<ProductDetailsPage />} />
      <Route path="/search" element={<SearchResultsPage />} />
      <Route path="/cart" element={<ShoppingCartPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/prescription" element={<PrescriptionSubmissionPage />} />
      <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
      <Route path="/track-order" element={<TrackOrderPage />} />
      <Route path="/services" element={<OurServicesPage />} />
      <Route path="/gallery" element={<GalleryPage />} />
      <Route path="/about" element={<AboutUsPage />} />
      <Route path="/contact" element={<ContactUsPage />} />
      <Route path="/location" element={<StoreLocationPage />} />
      <Route path="/login" element={<CustomerLoginPage />} />
      <Route path="/register" element={<CustomerRegistrationPage />} />
      <Route
        path="/offers"
        element={
          <RoutePlaceholderPage
            title="Pharmacy Offers & Wellness Highlights"
            description="Configured store promotions and seasonal OTC highlights will be managed via Admin Offers in Phase 7."
          />
        }
      />
      <Route path="/account" element={<MyAccountPage />} />
      <Route path="/orders" element={<MyOrdersPage />} />
      <Route path="/faq" element={<FaqPage />} />

      {/* Common URL aliases for PRD page names */}
      <Route path="/home" element={<Navigate to="/" replace />} />
      <Route path="/index.html" element={<Navigate to="/" replace />} />
      <Route path="/all-medicines" element={<Navigate to="/products" replace />} />
      <Route path="/medicines" element={<Navigate to="/products" replace />} />
      <Route path="/product-details" element={<Navigate to="/products" replace />} />
      <Route path="/search-results" element={<Navigate to="/search" replace />} />
      <Route path="/shopping-cart" element={<Navigate to="/cart" replace />} />
      <Route path="/order-request" element={<Navigate to="/checkout" replace />} />
      <Route path="/upload-prescription" element={<Navigate to="/prescription" replace />} />
      <Route path="/prescriptions" element={<Navigate to="/prescription" replace />} />
      <Route path="/prescription-submission" element={<Navigate to="/prescription" replace />} />
      <Route path="/about-us" element={<Navigate to="/about" replace />} />
      <Route path="/our-services" element={<Navigate to="/services" replace />} />
      <Route path="/our-gallery" element={<Navigate to="/gallery" replace />} />
      <Route path="/contact-us" element={<Navigate to="/contact" replace />} />
      <Route path="/store-location" element={<Navigate to="/location" replace />} />
      <Route path="/customer-login" element={<Navigate to="/login" replace />} />
      <Route path="/signin" element={<Navigate to="/login" replace />} />
      <Route path="/customer-registration" element={<Navigate to="/register" replace />} />
      <Route path="/signup" element={<Navigate to="/register" replace />} />
      <Route path="/my-account" element={<Navigate to="/account" replace />} />
      <Route path="/profile" element={<Navigate to="/account" replace />} />
      <Route path="/my-orders" element={<Navigate to="/orders" replace />} />
      <Route path="/faqs" element={<Navigate to="/faq" replace />} />
      <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />
      <Route path="/terms" element={<Navigate to="/terms-and-conditions" replace />} />
      <Route
        path="/privacy-policy"
        element={
          <RoutePlaceholderPage
            title="Privacy Policy"
            description="Verified business privacy policy page will be implemented in Phase 6."
          />
        }
      />
      <Route
        path="/terms-and-conditions"
        element={
          <RoutePlaceholderPage
            title="Terms and Conditions"
            description="Verified business terms and conditions will be implemented in Phase 6."
          />
        }
      />
      <Route
        path="/refund-policy"
        element={
          <RoutePlaceholderPage
            title="Refund and Cancellation Policy"
            description="Verified store refund and cancellation policy will be implemented in Phase 6."
          />
        }
      />
      <Route
        path="/shipping-policy"
        element={
          <RoutePlaceholderPage
            title="Shipping and Delivery Policy"
            description="Configured pickup and delivery policy will be implemented in Phase 6."
          />
        }
      />
      <Route
        path="/medical-disclaimer"
        element={
          <RoutePlaceholderPage
            title="Medical Disclaimer"
            description="Informational pharmacy disclaimer and non-diagnosis notice will be implemented in Phase 6."
          />
        }
      />
      <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}
