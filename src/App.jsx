import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { Routes, Route, useLocation } from 'react-router-dom'
import { fetchPublicSettings } from './data/settings'
import { fetchCities, fetchDistricts } from './data/locations'
import { fetchCategories } from './data/categories'
import Header from './shared components/Header'
import Footer from './shared components/Footer'
import HomePage from './pages/HomePage'
import SpacesPage from './pages/SpacesPage'
import SpaceDetailsPage from './pages/SpaceDetailsPage'
import CheckoutPage from './pages/CheckoutPage'
import About from './pages/About'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import Orders from './pages/Orders'
import ComplaintsPage from './pages/ComplaintsPage'
import UsagePolicyPage from './pages/UsagePolicyPage'
import TermsPage from './pages/TermsPage'
import AdminLayout from './components/admin/AdminLayout'
import AdminOverview from './components/admin/AdminOverview'
import AdminSpaces from './components/admin/AdminSpaces'
import AdminSpaceForm from './components/admin/AdminSpaceForm'
import AdminSpaceDetails from './components/admin/AdminSpaceDetails'
import AdminBookings from './components/admin/AdminBookings'
import AdminBookingDetails from './components/admin/AdminBookingDetails'
import AdminPayments from './components/admin/AdminPayments'
import AdminPaymentDetails from './components/admin/AdminPaymentDetails'
import AdminCategories from './components/admin/AdminCategories'
import AdminLocations from './components/admin/AdminLocations'
import AdminUsers from './components/admin/AdminUsers'
import AdminUserDetails from './components/admin/AdminUserDetails'
import AdminReviews from './components/admin/AdminReviews'
import AdminComplaints from './components/admin/AdminComplaints'
import AdminComplaintDetails from './components/admin/AdminComplaintDetails'
import AdminSettings from './components/admin/AdminSettings'

function App() {
  const dispatch = useDispatch()
  const { pathname } = useLocation()
  const isAdminRoute = pathname.startsWith('/admin')

  useEffect(() => {
    dispatch(fetchPublicSettings())
    dispatch(fetchCities())
    dispatch(fetchDistricts())
    dispatch(fetchCategories())
  }, [dispatch])

  return (
    <div className="min-h-screen flex flex-col">
      {!isAdminRoute && <Header />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/spaces" element={<SpacesPage />} />
          <Route path="/spaces/:id" element={<SpaceDetailsPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/how-it-works" element={<About />} />
          <Route path="/about" element={<About />} />
          <Route path="/dashboard" element={<Orders />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/complaints" element={<ComplaintsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/usage-policy" element={<UsagePolicyPage />} />
          <Route path="/privacy-policy" element={<UsagePolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />

          {/* Admin Dashboard Nested Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminOverview />} />
            <Route path="spaces" element={<AdminSpaces />} />
            <Route path="spaces/create" element={<AdminSpaceForm />} />
            <Route path="spaces/:id" element={<AdminSpaceDetails />} />
            <Route path="spaces/:id/edit" element={<AdminSpaceForm />} />
            <Route path="bookings" element={<AdminBookings />} />
            <Route path="bookings/:id" element={<AdminBookingDetails />} />
            <Route path="payments" element={<AdminPayments />} />
            <Route path="payments/:id" element={<AdminPaymentDetails />} />
            <Route path="categories" element={<AdminCategories />} />
            <Route path="locations" element={<AdminLocations />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="users/:id" element={<AdminUserDetails />} />
            <Route path="reviews" element={<AdminReviews />} />
            <Route path="complaints" element={<AdminComplaints />} />
            <Route path="complaints/:id" element={<AdminComplaintDetails />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>

          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      {!isAdminRoute && <Footer />}
    </div>
  )
}

export default App
