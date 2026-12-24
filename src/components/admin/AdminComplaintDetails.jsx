import { Link, useParams } from 'react-router-dom'
import {
  AlertCircle,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  User,
} from 'lucide-react'
import AdminPageHeader from './ui/AdminPageHeader'
import DetailsSection from './ui/DetailsSection'
import StatusBadge from './ui/StatusBadge'
import BookingTimeline from './ui/BookingTimeline'
import ComplaintStatusForm from './complaints/ComplaintStatusForm'
import { COMPLAINT_STATUS_LABELS } from '../../data/complaints'
import { useAdminComplaintDetails } from './complaints/useAdminComplaintDetails'

export default function AdminComplaintDetails() {
  const { id } = useParams()
  const {
    complaint,
    loading,
    submitting,
    error,
    actionMessage,
    handleUpdate,
  } = useAdminComplaintDetails(id)

  if (loading && !complaint) {
    return (
      <div className="bg-white rounded-2xl border border-neutral-100 p-12 flex flex-col items-center justify-center gap-3 text-neutral-500">
        <Loader2 size={28} className="animate-spin text-primary" />
        <span className="text-sm font-bold">جاري تحميل تفاصيل الشكوى...</span>
      </div>
    )
  }

  if (!complaint) {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl bg-red-50 border border-red-200 p-5 flex items-center gap-2.5 text-sm font-bold text-danger">
          <AlertCircle size={18} className="shrink-0" />
          <span>{error || 'تعذر العثور على بيانات الشكوى.'}</span>
        </div>
        <Link
          to="/admin/complaints"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-neutral-200 text-neutral text-xs sm:text-sm font-bold hover:border-primary"
        >
          <ArrowRight size={16} />
          <span>العودة للشكاوى</span>
        </Link>
      </div>
    )
  }

  const isBookingComplaint = Boolean(complaint.booking)

  const timeline = [
    {
      title: 'تم استلام الشكوى من العميل',
      date: complaint.createdAt,
      done: true,
    },
    ...(complaint.status === 'in_progress'
      ? [
          {
            title: 'جاري معالجة الشكوى من الإدارة',
            date: complaint.updatedAt || 'قيد التنفيذ',
            done: true,
          },
        ]
      : complaint.status === 'resolved'
        ? [
            { title: 'جاري معالجة الشكوى', date: 'مكتمل', done: true },
            {
              title: 'تم حل الشكوى',
              date: complaint.updatedAt || 'تم الحل',
              done: true,
            },
          ]
        : complaint.status === 'closed'
          ? [
              { title: 'تم حل الشكوى', date: 'مكتمل', done: true },
              {
                title: 'تم إغلاق الشكوى نهائياً',
                date: complaint.updatedAt || 'مغلقة',
                done: true,
              },
            ]
          : [
              {
                title: 'بانتظار مراجعة الإدارة',
                date: COMPLAINT_STATUS_LABELS.pending,
                done: false,
              },
            ]),
  ]

  return (
    <div className="space-y-6">
      <AdminPageHeader
        breadcrumbs={[
          { label: 'لوحة الإدارة', to: '/admin' },
          { label: 'الشكاوى', to: '/admin/complaints' },
          { label: `#${complaint.code}` },
        ]}
        title={`تفاصيل الشكوى #${complaint.code}`}
        description={`تاريخ الإرسال: ${complaint.createdAt}`}
        actions={
          <Link
            to="/admin/complaints"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-neutral-200 text-neutral text-xs sm:text-sm font-bold hover:border-primary"
          >
            <ArrowRight size={16} />
            <span>رجوع</span>
          </Link>
        }
      />

      {error && (
        <div className="rounded-2xl bg-red-50 border border-red-200 p-4 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-danger">
          <AlertCircle size={18} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {actionMessage && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-emerald-700">
          <CheckCircle2 size={18} className="shrink-0" />
          <span>{actionMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-6 items-start">
        {/* Main Column */}
        <div className="space-y-6">
          <DetailsSection
            title="محتوى الشكوى"
            actions={
              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full ${
                    isBookingComplaint
                      ? 'bg-primary-50 text-primary'
                      : 'bg-neutral-100 text-neutral-600'
                  }`}
                >
                  {isBookingComplaint ? (
                    <Building2 size={12} />
                  ) : (
                    <MessageSquare size={12} />
                  )}
                  <span>
                    {isBookingComplaint ? 'شكوى على مساحة مستأجرة' : 'شكوى عامة'}
                  </span>
                </span>
                <StatusBadge status={complaint.status} />
              </div>
            }
          >
            <div className="space-y-4">
              <div>
                <span className="block text-xs font-semibold text-neutral-500 mb-1">
                  عنوان الشكوى
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-neutral">
                  {complaint.title}
                </h3>
              </div>

              <div>
                <span className="block text-xs font-semibold text-neutral-500 mb-1.5">
                  التفاصيل الكاملة
                </span>
                <div className="rounded-xl bg-neutral-50 border border-neutral-100 p-4 text-xs sm:text-sm font-medium text-neutral-700 leading-relaxed whitespace-pre-line">
                  {complaint.description}
                </div>
              </div>
            </div>
          </DetailsSection>

          {isBookingComplaint && (
            <DetailsSection title="الحجز والمساحة المرتبطة">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="text-xs font-extrabold text-primary" dir="ltr">
                    #{complaint.booking.code}
                  </span>
                  <h4 className="text-base font-extrabold text-neutral">
                    {complaint.booking.spaceTitle}
                  </h4>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-neutral-500">
                    {complaint.booking.spaceCity && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={13} className="text-primary" />
                        <span>{complaint.booking.spaceCity}</span>
                      </span>
                    )}
                    {complaint.booking.startDate && complaint.booking.endDate && (
                      <span className="inline-flex items-center gap-1">
                        <Calendar size={13} className="text-primary" />
                        <span>
                          {complaint.booking.startDate} →{' '}
                          {complaint.booking.endDate}
                        </span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {complaint.booking.id && (
                    <Link
                      to={`/admin/bookings/${complaint.booking.id}`}
                      className="px-3.5 py-2 rounded-xl bg-primary-50 text-primary text-xs font-bold hover:bg-primary-100 transition-colors"
                    >
                      عرض الحجز
                    </Link>
                  )}
                  {complaint.booking.spaceId && (
                    <Link
                      to={`/admin/spaces/${complaint.booking.spaceId}`}
                      className="px-3.5 py-2 rounded-xl bg-neutral-100 text-neutral text-xs font-bold hover:bg-neutral-200 transition-colors"
                    >
                      عرض المساحة
                    </Link>
                  )}
                </div>
              </div>
            </DetailsSection>
          )}

          <DetailsSection title="سجل مراحل الشكوى">
            <BookingTimeline items={timeline} />
          </DetailsSection>
        </div>

        {/* Side Column */}
        <div className="space-y-6">
          <ComplaintStatusForm
            key={`${complaint.id}-${complaint.status}-${complaint.updatedAt}`}
            status={complaint.status}
            adminNotes={complaint.adminNotes}
            submitting={submitting}
            onSave={handleUpdate}
          />

          <DetailsSection title="بيانات مقدم الشكوى">
            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex items-center gap-2.5 font-bold text-neutral">
                <User size={16} className="text-primary" />
                <span>{complaint.clientName}</span>
              </div>
              <div className="flex items-center gap-2.5 font-medium text-neutral-600">
                <Phone size={16} className="text-neutral-400" />
                <span dir="ltr">{complaint.phone}</span>
              </div>
              {complaint.clientEmail && (
                <div className="flex items-center gap-2.5 font-medium text-neutral-600">
                  <Mail size={16} className="text-neutral-400" />
                  <span dir="ltr">{complaint.clientEmail}</span>
                </div>
              )}
              {complaint.clientId && (
                <div className="pt-2">
                  <Link
                    to={`/admin/users/${complaint.clientId}`}
                    className="text-xs font-bold text-primary hover:underline"
                  >
                    عرض ملف العميل
                  </Link>
                </div>
              )}
            </div>
          </DetailsSection>
        </div>
      </div>
    </div>
  )
}
