import SpacesHeader from '../components/spaces/SpacesHeader'
import SpacesFilter from '../components/spaces/SpacesFilter'
import SpacesGrid from '../components/spaces/SpacesGrid'
import useSpacesPage from '../components/spaces/useSpacesPage'

export default function SpacesPage() {
  const {
    spaces,
    pagination,
    loading,
    error,
    categories,
    cities,
    availableDistricts,
    page,
    setPage,
    sortBy,
    handleSortChange,
    draftFilters,
    updateDraft,
    handleApplyFilters,
    handleResetFilters,
  } = useSpacesPage()

  return (
    <div className="w-full min-h-screen bg-page/60 py-6 sm:py-8 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <SpacesHeader sortBy={sortBy} onSortChange={handleSortChange} />

        <div className="grid grid-cols-1 lg:grid-cols-[290px_1fr] gap-6 items-start">
          <SpacesFilter
            filters={draftFilters}
            categories={categories}
            cities={cities}
            districts={availableDistricts}
            onFilterChange={updateDraft}
            onApply={handleApplyFilters}
            onReset={handleResetFilters}
          />

          <SpacesGrid
            spaces={spaces}
            pagination={pagination}
            loading={loading}
            error={error}
            page={page}
            onPageChange={setPage}
          />
        </div>
      </div>
    </div>
  )
}
