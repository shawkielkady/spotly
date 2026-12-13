import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import usersApi from './usersApi'
import { normalizeUser, normalizeUserList } from './usersModels'

const initialState = {
  items: [],
  currentUser: null,
  pagination: null,
  loading: false,
  detailsLoading: false,
  submitting: false,
  error: null,
}

export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (params, { rejectWithValue }) => {
    try {
      const response = await usersApi.getAll(params)
      const data = response?.data ?? response
      const list = Array.isArray(data) ? data : data?.users ?? []
      return {
        items: normalizeUserList(list),
        pagination: data?.pagination ?? null,
      }
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تحميل قائمة المستخدمين',
      })
    }
  }
)

export const fetchUserById = createAsyncThunk(
  'users/fetchUserById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await usersApi.getById(id)
      const data = response?.data ?? response
      return normalizeUser(data?.user ?? data)
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تحميل بيانات المستخدم',
      })
    }
  }
)

export const activateUser = createAsyncThunk(
  'users/activateUser',
  async (id, { rejectWithValue }) => {
    try {
      const response = await usersApi.activate(id)
      const data = response?.data ?? response
      return normalizeUser(data?.user ?? data) ?? { id, isActive: true, status: 'active' }
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تفعيل الحساب',
      })
    }
  }
)

export const deactivateUser = createAsyncThunk(
  'users/deactivateUser',
  async (id, { rejectWithValue }) => {
    try {
      const response = await usersApi.deactivate(id)
      const data = response?.data ?? response
      return normalizeUser(data?.user ?? data) ?? { id, isActive: false, status: 'inactive' }
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'تعذر تعطيل الحساب',
      })
    }
  }
)

function applyUserStatusUpdate(state, updated) {
  if (!updated?.id) return
  state.items = state.items.map((u) =>
    String(u.id) === String(updated.id) ? { ...u, ...updated } : u
  )
  if (state.currentUser && String(state.currentUser.id) === String(updated.id)) {
    state.currentUser = { ...state.currentUser, ...updated }
  }
}

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    clearUsersError: (state) => {
      state.error = null
    },
    clearCurrentUser: (state) => {
      state.currentUser = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload.items
        state.pagination = action.payload.pagination
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload?.message || 'تعذر تحميل قائمة المستخدمين'
      })

      .addCase(fetchUserById.pending, (state) => {
        state.detailsLoading = true
        state.error = null
      })
      .addCase(fetchUserById.fulfilled, (state, action) => {
        state.detailsLoading = false
        state.currentUser = action.payload
      })
      .addCase(fetchUserById.rejected, (state, action) => {
        state.detailsLoading = false
        state.error = action.payload?.message || 'تعذر تحميل بيانات المستخدم'
      })

      .addCase(activateUser.pending, (state) => {
        state.submitting = true
        state.error = null
      })
      .addCase(activateUser.fulfilled, (state, action) => {
        state.submitting = false
        applyUserStatusUpdate(state, action.payload)
      })
      .addCase(activateUser.rejected, (state, action) => {
        state.submitting = false
        state.error = action.payload?.message || 'تعذر تفعيل الحساب'
      })

      .addCase(deactivateUser.pending, (state) => {
        state.submitting = true
        state.error = null
      })
      .addCase(deactivateUser.fulfilled, (state, action) => {
        state.submitting = false
        applyUserStatusUpdate(state, action.payload)
      })
      .addCase(deactivateUser.rejected, (state, action) => {
        state.submitting = false
        state.error = action.payload?.message || 'تعذر تعطيل الحساب'
      })
  },
})

export const { clearUsersError, clearCurrentUser } = usersSlice.actions

export const selectUsers = (state) => state.users.items
export const selectCurrentUser = (state) => state.users.currentUser
export const selectUsersPagination = (state) => state.users.pagination
export const selectUsersLoading = (state) => state.users.loading
export const selectUserDetailsLoading = (state) => state.users.detailsLoading
export const selectUsersSubmitting = (state) => state.users.submitting
export const selectUsersError = (state) => state.users.error

export default usersSlice.reducer

