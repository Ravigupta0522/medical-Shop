import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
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
