import { useState } from 'react'
import { Edit3, MapPin, Plus, Power, X } from 'lucide-react'
import AdminPageHeader from './ui/AdminPageHeader'
import DataTable from './ui/DataTable'
import StatusBadge from './ui/StatusBadge'
import FormField from './ui/FormField'
import { CITIES_DATA, DISTRICTS_DATA } from '../../data/admin/locationsData'

export default function AdminLocations() {
  const [activeTab, setActiveTab] = useState('cities')
  const [cities, setCities] = useState(CITIES_DATA)
  const [districts, setDistricts] = useState(DISTRICTS_DATA)
  const [modalMode, setModalMode] = useState(null) // null | { type: 'city' | 'district', item?: obj }
  const [formState, setFormState] = useState({ name: '', slug: '', cityId: 1 })

  const openCityModal = (city = null) => {
    setFormState({
      name: city?.name || '',
      slug: city?.slug || '',
      cityId: 1,
    })
    setModalMode({ type: 'city', item: city })
  }

  const openDistrictModal = (district = null) => {
    setFormState({
      name: district?.name || '',
      slug: '',
      cityId: district?.cityId || cities[0]?.id || 1,
    })
    setModalMode({ type: 'district', item: district })
  }

  const handleSave = (e) => {
    e.preventDefault()
    if (modalMode.type === 'city') {
      if (modalMode.item) {
        setCities((prev) =>
          prev.map((c) =>
            c.id === modalMode.item.id
              ? { ...c, name: formState.name, slug: formState.slug }
              : c
          )
        )
      } else {
        setCities((prev) => [
          ...prev,
          {
            id: Date.now(),
            name: formState.name,
            slug: formState.slug,
            districtsCount: 0,
            spacesCount: 0,
            isActive: true,
          },
        ])
      }
    } else {
      const parentCity = cities.find((c) => c.id === Number(formState.cityId))
      if (modalMode.item) {
        setDistricts((prev) =>
          prev.map((d) =>
            d.id === modalMode.item.id
              ? {
                  ...d,
                  name: formState.name,
                  cityId: Number(formState.cityId),
                  cityName: parentCity?.name || d.cityName,
                }
              : d
          )
        )
      } else {
        setDistricts((prev) => [
          ...prev,
          {
            id: Date.now(),
            name: formState.name,
            cityId: Number(formState.cityId),
            cityName: parentCity?.name || '',
            spacesCount: 0,
            isActive: true,
          },
        ])
      }
    }
    setModalMode(null)
  }

  const cityColumns = [
    {
      key: 'name',
      label: 'المدينة',
      render: (row) => (
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center">
            <MapPin size={15} />
          </div>
          <span className="font-extrabold text-neutral">{row.name}</span>
        </div>
      ),
    },
    {
      key: 'slug',
      label: 'Slug',
      render: (row) => (
        <span className="text-xs font-semibold text-neutral-500" dir="ltr">
          {row.slug}
        </span>
      ),
    },
    {
      key: 'districtsCount',
      label: 'عدد المناطق',
      render: (row) => (
        <span className="font-bold text-neutral">{row.districtsCount} مناطق</span>
      ),
    },
    {
      key: 'spacesCount',
      label: 'عدد المساحات',
      render: (row) => (
        <span className="font-bold text-neutral">{row.spacesCount} مساحة</span>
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
            onClick={() => openCityModal(row)}
            title="تعديل"
            className="w-8 h-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center hover:bg-primary-100 cursor-pointer"
          >
            <Edit3 size={14} />
          </button>
          <button
            type="button"
            onClick={() =>
              setCities((prev) =>
                prev.map((c) =>
                  c.id === row.id ? { ...c, isActive: !c.isActive } : c
                )
              )
            }
            title={row.isActive ? 'تعطيل' : 'تفعيل'}
            className="w-8 h-8 rounded-lg bg-neutral-100 text-neutral-600 flex items-center justify-center hover:bg-neutral-200 cursor-pointer"
          >
            <Power size={14} />
          </button>
        </div>
      ),
    },
  ]

  const districtColumns = [
    {
      key: 'name',
      label: 'اسم المنطقة',
      render: (row) => (
        <span className="font-extrabold text-neutral">{row.name}</span>
      ),
    },
    {
      key: 'cityName',
      label: 'المدينة التابعة',
      render: (row) => (
        <span className="font-semibold text-neutral-600">{row.cityName}</span>
      ),
    },
    {
      key: 'spacesCount',
      label: 'عدد المساحات',
      render: (row) => (
        <span className="font-bold text-neutral">{row.spacesCount} مساحة</span>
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
            onClick={() => openDistrictModal(row)}
            title="تعديل"
            className="w-8 h-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center hover:bg-primary-100 cursor-pointer"
          >
            <Edit3 size={14} />
          </button>
          <button
            type="button"
            onClick={() =>
              setDistricts((prev) =>
                prev.map((d) =>
                  d.id === row.id ? { ...d, isActive: !d.isActive } : d
                )
              )
            }
            title={row.isActive ? 'تعطيل' : 'تفعيل'}
            className="w-8 h-8 rounded-lg bg-neutral-100 text-neutral-600 flex items-center justify-center hover:bg-neutral-200 cursor-pointer"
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
          { label: 'المدن والمناطق' },
        ]}
        title="إدارة المدن والمناطق"
        description="إدارة المحافظات والمناطق التجارية المتاحة داخل منصة Spotly."
        actions={
          <button
            type="button"
            onClick={() =>
              activeTab === 'cities' ? openCityModal() : openDistrictModal()
            }
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-600 text-white text-xs sm:text-sm font-bold cursor-pointer transition-colors"
          >
            <Plus size={16} />
            <span>
              {activeTab === 'cities' ? 'إضافة مدينة' : 'إضافة منطقة'}
            </span>
          </button>
        }
      />

      {/* Tabs */}
      <div className="inline-flex p-1 rounded-xl bg-white border border-neutral-200 shadow-xs">
        <button
          type="button"
          onClick={() => setActiveTab('cities')}
          className={`px-5 py-2 rounded-lg text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
            activeTab === 'cities'
              ? 'bg-primary text-white'
              : 'text-neutral-600 hover:text-primary'
          }`}
        >
          المدن ({cities.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('districts')}
          className={`px-5 py-2 rounded-lg text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
            activeTab === 'districts'
              ? 'bg-primary text-white'
              : 'text-neutral-600 hover:text-primary'
          }`}
        >
          المناطق ({districts.length})
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-neutral-100 shadow-xs overflow-hidden">
        {activeTab === 'cities' ? (
          <DataTable columns={cityColumns} data={cities} />
        ) : (
          <DataTable columns={districtColumns} data={districts} />
        )}
      </div>

      {/* Add / Edit Modal */}
      {modalMode && (
        <div
          className="fixed inset-0 z-120 flex items-center justify-center p-4 bg-neutral/50 backdrop-blur-xs"
          onClick={() => setModalMode(null)}
        >
          <form
            onSubmit={handleSave}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white rounded-2xl p-6 shadow-xl border border-neutral-100 space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
              <h3 className="text-base font-extrabold text-neutral">
                {modalMode.type === 'city'
                  ? modalMode.item
                    ? 'تعديل المدينة'
                    : 'إضافة مدينة جديدة'
                  : modalMode.item
                    ? 'تعديل المنطقة'
                    : 'إضافة منطقة جديدة'}
              </h3>
              <button
                type="button"
                onClick={() => setModalMode(null)}
                className="p-1.5 rounded-lg text-neutral-400 hover:bg-neutral-100 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <FormField
              label={modalMode.type === 'city' ? 'اسم المدينة' : 'اسم المنطقة'}
              required
            >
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

            {modalMode.type === 'city' ? (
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
            ) : (
              <FormField label="المدينة التابعة" required>
                <select
                  value={formState.cityId}
                  onChange={(e) =>
                    setFormState({ ...formState, cityId: e.target.value })
                  }
                  className="w-full h-10 px-3 rounded-xl bg-neutral-50 border border-neutral-200 text-sm font-semibold text-neutral outline-none focus:bg-white focus:border-primary"
                >
                  {cities.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </FormField>
            )}

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setModalMode(null)}
                className="px-4 py-2 rounded-xl bg-neutral-100 text-neutral text-xs sm:text-sm font-bold cursor-pointer"
              >
                إلغاء
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-primary text-white text-xs sm:text-sm font-bold cursor-pointer hover:bg-primary-600"
              >
                حفظ
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

