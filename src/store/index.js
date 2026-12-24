import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../data/auth/authSlice'
import categoriesReducer from '../data/categories/categoriesSlice'
import locationsReducer from '../data/locations/locationsSlice'
import settingsReducer from '../data/settings/settingsSlice'
import spacesReducer from '../data/spaces/spacesSlice'
import bookingsReducer from '../data/bookings/bookingsSlice'
import paymentsReducer from '../data/payments/paymentsSlice'
import usersReducer from '../data/users/usersSlice'
import complaintsReducer from '../data/complaints/complaintsSlice'
import reviewsReducer from '../data/reviews/reviewsSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    categories: categoriesReducer,
    locations: locationsReducer,
    settings: settingsReducer,
    spaces: spacesReducer,
    bookings: bookingsReducer,
    payments: paymentsReducer,
    users: usersReducer,
    complaints: complaintsReducer,
    reviews: reviewsReducer,
  },
})

export default store
