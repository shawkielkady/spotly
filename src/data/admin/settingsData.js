export const SETTINGS_DATA = {
  pricing: {
    serviceFeeType: 'percentage', // 'fixed' | 'percentage'
    serviceFeeValue: 10,
    vatPercentage: 14,
    currency: 'EGP',
  },
  instapay: {
    receiverName: 'Spotly Commercial Spaces',
    receiverPhone: '01000000000',
  },
}

export const DASHBOARD_CHARTS = {
  monthlyBookings: [
    { month: 'يونيو', bookings: 18, revenue: 34000 },
    { month: 'يوليو', bookings: 24, revenue: 46500 },
    { month: 'أغسطس', bookings: 21, revenue: 41000 },
    { month: 'سبتمبر', bookings: 31, revenue: 62000 },
    { month: 'أكتوبر', bookings: 39, revenue: 78500 },
    { month: 'نوفمبر', bookings: 35, revenue: 71000 },
  ],
  spacesStats: [
    { label: 'منشورة ومتاحة', count: 96, percentage: 75, barClass: 'bg-secondary' },
    { label: 'مسودات', count: 20, percentage: 16, barClass: 'bg-neutral-400' },
    { label: 'بانتظار المراجعة', count: 12, percentage: 9, barClass: 'bg-amber-400' },
  ],
  paymentStats: {
    verifiedAmount: 198400,
    pendingAmount: 36500,
    rejectedCount: 3,
    verifiedPercentage: 84,
  },
}

