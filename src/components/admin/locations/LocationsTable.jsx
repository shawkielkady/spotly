import { Edit3, Loader2, MapPin, Power } from 'lucide-react'
import DataTable from '../ui/DataTable'
import StatusBadge from '../ui/StatusBadge'

export default function LocationsTable({
  activeTab,
  cities,
  districts,
  loading = false,
  togglingId = null,
  onEditCity,
  onToggleCity,
  onEditDistrict,
  onToggleDistrict,
}) {
  const currentList = activeTab === 'cities' ? cities : districts

  if (loading && currentList.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-neutral-100 shadow-xs p-12 flex flex-col items-center justify-center gap-2 text-neutral-500">
        <Loader2 size={24} className="animate-spin text-primary" />
        <span className="text-xs sm:text-sm font-bold">
          {activeTab === 'cities'
            ? 'جاري تحميل المدن...'
            : 'جاري تحميل المناطق...'}
        </span>
      </div>
    )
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
      render: (row) => {
        const isToggling = togglingId === row.id
        return (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onEditCity(row)}
              title="تعديل"
              className="w-8 h-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center hover:bg-primary-100 cursor-pointer"
            >
              <Edit3 size={14} />
            </button>
            <button
              type="button"
              disabled={isToggling}
              onClick={() => onToggleCity(row)}
              title={row.isActive ? 'تعطيل' : 'تفعيل'}
              className={`w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer disabled:opacity-50 ${
                row.isActive
                  ? 'bg-neutral-100 text-neutral-600 hover:bg-red-50 hover:text-danger'
                  : 'bg-secondary-50 text-secondary-700 hover:bg-secondary-100'
              }`}
            >
              {isToggling ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <Power size={14} />
              )}
            </button>
          </div>
        )
      },
    },
  ]

  const districtColumns = [
    {
      key: 'name',
      label: 'اسم المنطقة',
      render: (row) => (
        <div>
          <span className="block font-extrabold text-neutral">{row.name}</span>
          {row.slug && (
            <span className="block text-[11px] text-neutral-400" dir="ltr">
              {row.slug}
            </span>
          )}
        </div>
      ),
    },
    {
      key: 'cityName',
      label: 'المدينة التابعة',
      render: (row) => (
        <span className="font-semibold text-neutral-600">
          {row.cityName || '—'}
        </span>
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
      render: (row) => {
        const isToggling = togglingId === row.id
        return (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onEditDistrict(row)}
              title="تعديل"
              className="w-8 h-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center hover:bg-primary-100 cursor-pointer"
            >
              <Edit3 size={14} />
            </button>
            <button
              type="button"
              disabled={isToggling}
              onClick={() => onToggleDistrict(row)}
              title={row.isActive ? 'تعطيل' : 'تفعيل'}
              className={`w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer disabled:opacity-50 ${
                row.isActive
                  ? 'bg-neutral-100 text-neutral-600 hover:bg-red-50 hover:text-danger'
                  : 'bg-secondary-50 text-secondary-700 hover:bg-secondary-100'
              }`}
            >
              {isToggling ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <Power size={14} />
              )}
            </button>
          </div>
        )
      },
    },
  ]

  return (
    <div className="bg-white rounded-2xl border border-neutral-100 shadow-xs overflow-hidden">
      {activeTab === 'cities' ? (
        <DataTable columns={cityColumns} data={cities} />
      ) : (
        <DataTable columns={districtColumns} data={districts} />
      )}
    </div>
  )
}
