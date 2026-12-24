import { Link } from 'react-router-dom'
import { AlertCircle, ArrowRight, Loader2 } from 'lucide-react'
import SpaceGallery from '../components/space details/SpaceGallery'
import SpaceDetailsInfo from '../components/space details/SpaceDetailsInfo'
import SpaceBookingCard from '../components/space details/SpaceBookingCard'
import CreateReviewModal from '../components/reviews/CreateReviewModal'
import useSpaceDetails from '../components/space details/useSpaceDetails'

export default function SpaceDetailsPage() {
  const {
    space,
    loading,
    error,
    settings,
    reviews,
    reviewsPagination,
    reviewsLoading,
    reviewsPage,
    setReviewsPage,
    eligibleBookings,
    isReviewModalOpen,
    reviewSubmitting,
    reviewError,
    reviewSuccess,
    handleOpenReviewModal,
    handleCloseReviewModal,
    handleSubmitReview,
    isFavorited,
    favoriteLoading,
    copiedShare,
    handleToggleFavorite,
    handleShare,
  } = useSpaceDetails()

  if (loading) {
    return (
      <div className="w-full min-h-screen bg-page/60 py-16 px-4 flex flex-col items-center justify-center gap-3 text-neutral-500">
        <Loader2 size={30} className="animate-spin text-primary" />
        <span className="text-sm font-bold">جاري تحميل تفاصيل المساحة...</span>
      </div>
    )
  }

  if (!space) {
    return (
      <div className="w-full min-h-screen bg-page/60 py-12 px-4">
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="p-4 rounded-2xl bg-red-50 border border-red-200/70 flex items-center gap-2 text-sm font-bold text-danger">
            <AlertCircle size={18} />
            <span>{error || 'لم يتم العثور على المساحة المطلوبة'}</span>
          </div>
          <Link
            to="/spaces"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-neutral-200 text-neutral text-sm font-bold hover:border-primary"
          >
            <ArrowRight size={16} />
            <span>العودة لاستكشاف المساحات</span>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full min-h-screen bg-page/60 py-6 sm:py-8 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <SpaceGallery
          space={space}
          isFavorited={isFavorited}
          favoriteLoading={favoriteLoading}
          copiedShare={copiedShare}
          onToggleFavorite={handleToggleFavorite}
          onShare={handleShare}
        />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 items-start">
          <SpaceDetailsInfo
            space={space}
            reviews={reviews}
            reviewsPagination={reviewsPagination}
            reviewsLoading={reviewsLoading}
            reviewsPage={reviewsPage}
            onReviewsPageChange={setReviewsPage}
            onOpenReviewModal={handleOpenReviewModal}
            reviewSuccess={reviewSuccess}
          />
          <SpaceBookingCard space={space} settings={settings} />
        </div>

        <CreateReviewModal
          key={isReviewModalOpen ? `space-${space.id}` : 'closed'}
          isOpen={isReviewModalOpen}
          eligibleBookings={eligibleBookings}
          spaceTitle={space.title}
          submitting={reviewSubmitting}
          error={reviewError}
          onSubmit={handleSubmitReview}
          onClose={handleCloseReviewModal}
        />
      </div>
    </div>
  )
}
