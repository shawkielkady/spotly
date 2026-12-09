import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  activateCategory,
  clearCategoriesError,
  createCategory,
  deactivateCategory,
  fetchCategories,
  selectCategories,
  selectCategoriesError,
  selectCategoriesLoading,
  selectCategoriesPagination,
  selectCategoriesSubmitting,
  updateCategory,
} from '../../../data/categories'

const INITIAL_FORM_STATE = {
  name: '',
  slug: '',
  icon: 'Store',
  description: '',
  sortOrder: 0,
}

export default function useAdminCategories() {
  const dispatch = useDispatch()
  const categories = useSelector(selectCategories)
  const pagination = useSelector(selectCategoriesPagination)
  const loading = useSelector(selectCategoriesLoading)
  const submitting = useSelector(selectCategoriesSubmitting)
  const error = useSelector(selectCategoriesError)

  const [page, setPage] = useState(1)
  const [editingCategory, setEditingCategory] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [togglingId, setTogglingId] = useState(null)
  const [formState, setFormState] = useState(INITIAL_FORM_STATE)

  useEffect(() => {
    dispatch(fetchCategories({ page, limit: 10 }))
  }, [dispatch, page])

  const openCreateModal = () => {
    dispatch(clearCategoriesError())
    setEditingCategory(null)
    setFormState({
      ...INITIAL_FORM_STATE,
      sortOrder: categories.length + 1,
    })
    setIsModalOpen(true)
  }

  const openEditModal = (category) => {
    dispatch(clearCategoriesError())
    setEditingCategory(category)
    setFormState({
      name: category.name || '',
      slug: category.slug || '',
      icon: category.icon || 'Store',
      description: category.description || '',
      sortOrder: category.sortOrder ?? 0,
    })
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setEditingCategory(null)
    dispatch(clearCategoriesError())
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingCategory?.id) {
        await dispatch(
          updateCategory({ id: editingCategory.id, data: formState })
        ).unwrap()
      } else {
        await dispatch(createCategory(formState)).unwrap()
      }
      closeModal()
    } catch {
      // Handled via categoriesSlice error state
    }
  }

  const handleToggleStatus = async (category) => {
    setTogglingId(category.id)
    try {
      if (category.isActive) {
        await dispatch(deactivateCategory(category.id)).unwrap()
      } else {
        await dispatch(activateCategory(category.id)).unwrap()
      }
    } catch {
      // Handled via categoriesSlice error state
    } finally {
      setTogglingId(null)
    }
  }

  return {
    categories,
    pagination,
    loading,
    submitting,
    error,
    page,
    setPage,
    isModalOpen,
    isEditing: Boolean(editingCategory?.id),
    formState,
    setFormState,
    togglingId,
    openCreateModal,
    openEditModal,
    closeModal,
    handleSubmit,
    handleToggleStatus,
  }
}

