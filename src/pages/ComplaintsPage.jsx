import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageSquareWarning,
} from 'lucide-react'
import ComplaintsHeader from '../components/complaints/ComplaintsHeader'
import ComplaintForm from '../components/complaints/ComplaintForm'
import ComplaintsFilterBar from '../components/complaints/ComplaintsFilterBar'
import ComplaintCard from '../components/complaints/ComplaintCard'
import ComplaintDetailsModal from '../components/complaints/ComplaintDetailsModal'
import Pagination from '../shared components/ui/Pagination'
import { useClientComplaints } from '../components/complaints/useClientComplaints'

export default function ComplaintsPage() {
  const {
    complaints,
    filteredComplaints,
    availableBookings,
    prefilledBookingId,
    pagination,
    loading,
    bookingsLoading,
    detailsLoading,
    submitting,
    error,
    page,
    setPage,
    statusFilter,
    handleStatusChange,
    search,
    setSearch,
    isFormOpen,
    setIsFormOpen,
    selectedComplaint,
    successMessage,
    setSuccessMessage,
    handleCreateComplaint,
    handleViewDetails,
    handleCloseModal,
  } = useClientComplaints()

  const totalPages = Math.max(1, pagination?.totalPages || 1)
  const totalCount = pagination?.total ?? complaints.length

  return (
    <div className="w-full min-h-screen bg-page/60 py-6 sm:py-8 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <ComplaintsHeader
          isFormOpen={isFormOpen}
          onToggleForm={() => {
            setSuccessMessage('')
            setIsFormOpen((prev) => !prev)
          }}
        />

        {error && (
          <div className="mb-5 rounded-2xl bg-red-50 border border-red-200 p-4 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-danger">
            <AlertCircle size={18} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {successMessage && (
          <div className="mb-5 rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-emerald-700">
            <CheckCircle2 size={18} className="shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {isFormOpen && (
          <ComplaintForm
            bookings={availableBookings}
            bookingsLoading={bookingsLoading}
            initialBookingId={prefilledBookingId}
            submitting={submitting}
            onSubmit={handleCreateComplaint}
            onCancel={() => setIsFormOpen(false)}
          />
        )}

        <ComplaintsFilterBar
          statusFilter={statusFilter}
          onStatusChange={handleStatusChange}
          search={search}
          onSearchChange={setSearch}
        />

        {loading && complaints.length === 0 ? (
          <div className="bg-white rounded-2xl border border-neutral-100 p-12 flex flex-col items-center justify-center gap-3 text-neutral-500">
            <Loader2 size={28} className="animate-spin text-primary" />
            <span className="text-sm font-bold">جاري تحميل شكاواك...</span>
          </div>
        ) : filteredComplaints.length === 0 ? (
          <div className="bg-white rounded-2xl border border-neutral-100 p-12 text-center space-y-3">
            <MessageSquareWarning
              size={32}
              className="mx-auto text-neutral-400"
            />
            <h2 className="text-base font-extrabold text-neutral">
              لا توجد شكاوى مطابقة
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 font-medium">
              لم تقم بتقديم أي شكاوى ضمن هذا التصنيف بعد.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredComplaints.map((complaint) => (
              <ComplaintCard
                key={complaint.id}
                complaint={complaint}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>
        )}

        {totalCount > 0 && (
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
            totalLabel={`عرض ${filteredComplaints.length} من أصل ${totalCount} شكاوى`}
          />
        )}

        <ComplaintDetailsModal
          complaint={selectedComplaint}
          loading={detailsLoading}
          onClose={handleCloseModal}
        />
      </div>
    </div>
  )
}
