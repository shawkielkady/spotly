import { AlertCircle, Plus } from 'lucide-react'
import AdminPageHeader from './ui/AdminPageHeader'
import FilterDropdown from './ui/FilterDropdown'
import Pagination from '../../shared components/ui/Pagination'
import LocationsTable from './locations/LocationsTable'
import LocationFormModal from './locations/LocationFormModal'
import useAdminLocations from './locations/useAdminLocations'

export default function AdminLocations() {
  const {
    activeTab,
    setActiveTab,
    cities,
    citiesPagination,
    citiesPage,
    setCitiesPage,
    districts,
    districtsPagination,
    districtsPage,
    setDistrictsPage,
    cityFilter,
    setCityFilter,
    loading,
    submitting,
    error,
    togglingId,
    modalMode,
    formState,
    setFormState,
    openCityModal,
    openDistrictModal,
    closeModal,
    handleSubmit,
    handleToggleCity,
    handleToggleDistrict,
  } = useAdminLocations()

  const activePagination =
    activeTab === 'cities' ? citiesPagination : districtsPagination
  const currentPage = activeTab === 'cities' ? citiesPage : districtsPage
  const onPageChange = activeTab === 'cities' ? setCitiesPage : setDistrictsPage
  const activeCount = activeTab === 'cities' ? cities.length : districts.length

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

      {error && !modalMode && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200/70 flex items-center gap-2 text-xs sm:text-sm font-bold text-danger">
          <AlertCircle size={16} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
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

        {activeTab === 'districts' && (
          <FilterDropdown
            label="تصفية حسب المدينة"
            value={cityFilter}
            onChange={(val) => {
              setCityFilter(val)
              setDistrictsPage(1)
            }}
            options={[
              { value: '', label: 'كل المدن' },
              ...cities.map((c) => ({ value: String(c.id), label: c.name })),
            ]}
          />
        )}
      </div>

      <LocationsTable
        activeTab={activeTab}
        cities={cities}
        districts={districts}
        loading={loading}
        togglingId={togglingId}
        onEditCity={openCityModal}
        onToggleCity={handleToggleCity}
        onEditDistrict={openDistrictModal}
        onToggleDistrict={handleToggleDistrict}
      />

      {activePagination && activePagination.totalPages > 1 && (
        <Pagination
          currentPage={activePagination.currentPage || currentPage}
          totalPages={activePagination.totalPages}
          totalLabel={`عرض ${activeCount} من أصل ${activePagination.total ?? activeCount}`}
          onPageChange={onPageChange}
        />
      )}

      <LocationFormModal
        modalMode={modalMode}
        cities={cities}
        formState={formState}
        submitting={submitting}
        error={error}
        onChange={setFormState}
        onSubmit={handleSubmit}
        onClose={closeModal}
      />
    </div>
  )
}
