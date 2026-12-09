import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../data/auth/authSlice'
import categoriesReducer from '../data/categories/categoriesSlice'
import locationsReducer from '../data/locations/locationsSlice'
import settingsReducer from '../data/settings/settingsSlice'
import spacesReducer from '../data/spaces/spacesSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    categories: categoriesReducer,
    locations: locationsReducer,
    settings: settingsReducer,
    spaces: spacesReducer,
  },
})

export default store
