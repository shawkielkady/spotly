import { useState } from 'react'
import {
  Building2,
  Edit3,
  LayoutGrid,
  PartyPopper,
  Plus,
  Power,
  Store,
  Tag,
  X,
} from 'lucide-react'
import AdminPageHeader from './ui/AdminPageHeader'
import DataTable from './ui/DataTable'
import StatusBadge from './ui/StatusBadge'
import FormField from './ui/FormField'
import { CATEGORIES_DATA } from '../../data/admin/categoriesData'

const ICON_MAP = {
  Store,
  Tag,
  LayoutGrid,
  Building2,
  PartyPopper,
}

export default function AdminCategories() {
  const [categories, setCategories] = useState(CATEGORIES_DATA)
  const [dialogCategory, setDialogCategory] = useState(null) // null | {} (new) | category (edit)
  const [formState, setFormState] = useState({
    name: '',
    slug: '',
    icon: 'Store',
    description: '',
    sortOrder: 1,
    isActive: true,
  })

  const openCreate = () => {
    setFormState({
      name: '',
      slug: '',
      icon: 'Store',
      description: '',
      sortOrder: categories.length + 1,
      isActive: true,
    })
    setDialogCategory({})
  }

  const openEdit = (cat) => {
    setFormState({ ...cat })
    setDialogCategory(cat)
  }

  const handleSave = (e) => {
    e.preventDefault()
    if (dialogCategory?.id) {
      setCategories((prev) =>
        prev.map((c) => (c.id === dialogCategory.id ? { ...c, ...formState } : c))
      )
    } else {
      setCategories((prev) => [
        ...prev,
        {
          ...formState,
          id: Date.now(),
          spacesCount: 0,
        },
      ])
    }
    setDialogCategory(null)
  }

  const handleToggleActive = (id) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isActive: !c.isActive } : c))
    )
  }

  const columns = [
    {
      key: 'name',
      label: 'التصنيف',
      render: (row) => {
        const Icon = ICON_MAP[row.icon] || Store
        return (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-100 text-primary flex items-center justify-center shrink-0">
              <Icon size={18} />
            </div>
            <div>
              <span className="block font-extrabold text-neutral">{row.name}</span>
              <span className="block text-[11px] font-medium text-neutral-400" dir="ltr">
                /{row.slug}
              </span>
            </div>
          </div>
        )
      },
    },
    {
      key: 'description',
      label: 'الوصف',
      render: (row) => (
        <p className="text-xs font-medium text-neutral-600 line-clamp-2 max-w-xs">
          {row.description}
        </p>
      ),
    },
    {
      key: 'spacesCount',
      label: 'المساحات المرتبطة',
      render: (row) => (
        <span className="font-extrabold text-neutral">{row.spacesCount} مساحة</span>
      ),
    },
    {
      key: 'sortOrder',
      label: 'الترتيب',
      render: (row) => (
        <span className="inline-flex w-7 h-7 rounded-lg bg-neutral-100 text-neutral text-xs font-extrabold items-center justify-center">
          {row.sortOrder}
        </span>
      ),
    },
    {
      key: 'isActive',
      label: 'الحالة',
      render: (row) => (
        <StatusBadge status={row.isActive ? 'active' : 'inactive'} />
      ),
    },
    {
      key: 'actions',
      label: 'إجراءات',
      render: (row) => (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => openEdit(row)}
            title="تعديل"
            className="w-8 h-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center hover:bg-primary-100 cursor-pointer"
          >
            <Edit3 size={14} />
          </button>
          <button
            type="button"
            onClick={() => handleToggleActive(row.id)}
            title={row.isActive ? 'تعطيل' : 'تفعيل'}
            className={`w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer ${
              row.isActive
                ? 'bg-neutral-100 text-neutral-600 hover:bg-red-50 hover:text-danger'
                : 'bg-secondary-50 text-secondary-700 hover:bg-secondary-100'
            }`}
          >
            <Power size={14} />
          </button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <AdminPageHeader
        breadcrumbs={[
          { label: 'لوحة الإدارة', to: '/admin' },
          { label: 'التصنيفات' },
        ]}
        title="إدارة التصنيفات"
        description="تنظيم أنواع المساحات التجارية وترتيب ظهورها وحالة تفعيلها."
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-600 text-white text-xs sm:text-sm font-bold cursor-pointer transition-colors"
          >
            <Plus size={16} />
            <span>إضافة تصنيف</span>
          </button>
        }
      />

      <div className="bg-white rounded-2xl border border-neutral-100 shadow-xs overflow-hidden">
        <DataTable columns={columns} data={categories} />
      </div>

      {/* Add / Edit Category Dialog */}
      {dialogCategory && (
        <div
          className="fixed inset-0 z-120 flex items-center justify-center p-4 bg-neutral/50 backdrop-blur-xs"
          onClick={() => setDialogCategory(null)}
        >
          <form
            onSubmit={handleSave}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white rounded-2xl p-6 shadow-xl border border-neutral-100 space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
              <h3 className="text-base font-extrabold text-neutral">
                {dialogCategory.id ? 'تعديل التصنيف' : 'إضافة تصنيف جديد'}
              </h3>
              <button
                type="button"
                onClick={() => setDialogCategory(null)}
                className="p-1.5 rounded-lg text-neutral-400 hover:bg-neutral-100 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="اسم التصنيف" required>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) =>
                    setFormState({ ...formState, name: e.target.value })
                  }
                  className="w-full h-10 px-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
                />
              </FormField>

              <FormField label="الرابط المختصر (Slug)" required>
                <input
                  type="text"
                  dir="ltr"
                  required
                  value={formState.slug}
                  onChange={(e) =>
                    setFormState({ ...formState, slug: e.target.value })
                  }
                  className="w-full h-10 px-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral text-right outline-none focus:bg-white focus:border-primary"
                />
              </FormField>

              <FormField label="الأيقونة">
                <select
                  value={formState.icon}
                  onChange={(e) =>
                    setFormState({ ...formState, icon: e.target.value })
                  }
                  className="w-full h-10 px-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
                >
                  <option value="Store">Store (متجر / كشك)</option>
                  <option value="Tag">Tag (محل مؤقت)</option>
                  <option value="LayoutGrid">LayoutGrid (جناح عرض)</option>
                  <option value="Building2">Building2 (مول)</option>
                  <option value="PartyPopper">PartyPopper (فعاليات)</option>
                </select>
              </FormField>

              <FormField label="ترتيب الظهور">
                <input
                  type="number"
                  min="1"
                  value={formState.sortOrder}
                  onChange={(e) =>
                    setFormState({
                      ...formState,
                      sortOrder: Number(e.target.value),
                    })
                  }
                  className="w-full h-10 px-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
                />
              </FormField>
            </div>

            <FormField label="الوصف">
              <textarea
                rows={3}
                value={formState.description}
                onChange={(e) =>
                  setFormState({ ...formState, description: e.target.value })
                }
                className="w-full p-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
              />
            </FormField>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setDialogCategory(null)}
                className="px-4 py-2 rounded-xl bg-neutral-100 text-neutral text-xs sm:text-sm font-bold cursor-pointer"
              >
                إلغاء
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-primary text-white text-xs sm:text-sm font-bold cursor-pointer hover:bg-primary-600"
              >
                حفظ التصنيف
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

