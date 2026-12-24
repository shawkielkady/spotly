/**
 * Static mock data for Complaints feature (UI/UX only — before API integration).
 * Aligned with /api/v1/complaints in api_doc.md
 */

export const COMPLAINT_STATUS_TRANSITIONS = {
  pending: ['in_progress', 'resolved'],
  in_progress: ['resolved'],
  resolved: ['in_progress', 'closed'],
  closed: [],
}

export const COMPLAINT_STATUS_LABELS = {
  pending: 'قيد المراجعة',
  in_progress: 'جاري المعالجة',
  resolved: 'تم الحل',
  closed: 'مغلقة',
}

export const CLIENT_STATIC_BOOKINGS = [
  {
    id: 'bk-101',
    code: 'SPT-2026-849',
    spaceId: 'sp-1',
    spaceTitle: 'معرض الأفق التجاري - الزمالك',
    startDate: '2026-10-15',
    endDate: '2026-10-22',
  },
  {
    id: 'bk-102',
    code: 'SPT-2026-812',
    spaceId: 'sp-2',
    spaceTitle: 'كشك تجاري في سيتي سنتر الإسكندرية',
    startDate: '2026-11-01',
    endDate: '2026-11-05',
  },
  {
    id: 'bk-103',
    code: 'SPT-2026-755',
    spaceId: 'sp-3',
    spaceTitle: 'مساحة Pop-up Store في مول العرب',
    startDate: '2026-09-10',
    endDate: '2026-09-15',
  },
]

export const COMPLAINTS_DATA = [
  {
    id: 'cmp-501',
    code: 'CMP-2026-501',
    type: 'booking',
    clientId: 'usr-1',
    clientName: 'محمود كريم',
    clientEmail: 'mahmoud.karim@example.com',
    phone: '01012345678',
    title: 'عطل في التكييف المركزي بالمساحة المحجوزة',
    description:
      'عند استلام المساحة التجارية في اليوم الأول لاحظنا أن التكييف المركزي لا يعمل بالكفاءة المطلوبة، مما أثر على راحة العملاء داخل المعرض. نرجو سرعة إرسال فني صيانة لمعالجة المشكلة.',
    booking: {
      id: 'bk-101',
      code: 'SPT-2026-849',
      spaceId: 'sp-1',
      spaceTitle: 'معرض الأفق التجاري - الزمالك',
      spaceCity: 'القاهرة، الزمالك',
      startDate: '2026-10-15',
      endDate: '2026-10-22',
    },
    status: 'pending',
    adminNotes: '',
    createdAt: '2026-12-18 14:30',
    updatedAt: '2026-12-18 14:30',
  },
  {
    id: 'cmp-502',
    code: 'CMP-2026-502',
    type: 'general',
    clientId: 'usr-1',
    clientName: 'محمود كريم',
    clientEmail: 'mahmoud.karim@example.com',
    phone: '01012345678',
    title: 'تأخر مراجعة إيصال تحويل إنستاباي',
    description:
      'قمت برفع إيصال التحويل عبر إنستاباي منذ أكثر من 24 ساعة ولكن حالة الدفع لا تزال قيد المراجعة. أرجو التأكيد على استلام المبلغ في أسرع وقت.',
    booking: null,
    status: 'in_progress',
    adminNotes:
      'تم التواصل مع القسم المالي لمطابقة رقم العملية في كشف حساب إنستاباي اليوم.',
    createdAt: '2026-12-16 11:15',
    updatedAt: '2026-12-17 09:40',
  },
  {
    id: 'cmp-503',
    code: 'CMP-2026-503',
    type: 'booking',
    clientId: 'usr-2',
    clientName: 'سارة هاشم',
    clientEmail: 'sara.hashem@example.com',
    phone: '01123456789',
    title: 'نقص في مخارج الكهرباء داخل الكشك التجاري',
    description:
      'وفقاً لوصف المساحة يوجد 6 مخارج كهربائية مجهزة، لكن عند المعاينة والاستلام وجدنا مخرجين فقط يعملان بشكل سليم والباقي غير موصل.',
    booking: {
      id: 'bk-102',
      code: 'SPT-2026-812',
      spaceId: 'sp-2',
      spaceTitle: 'كشك تجاري في سيتي سنتر الإسكندرية',
      spaceCity: 'الإسكندرية، محرم بك',
      startDate: '2026-11-01',
      endDate: '2026-11-05',
    },
    status: 'resolved',
    adminNotes:
      'تم إرسال فريق الصيانة وإصلاح جميع المخارج الكهربائية وتأكيد رضا العميلة عبر الهاتف.',
    createdAt: '2026-12-10 16:05',
    updatedAt: '2026-12-12 13:20',
  },
  {
    id: 'cmp-504',
    code: 'CMP-2026-504',
    type: 'general',
    clientId: 'usr-3',
    clientName: 'كريم عبد الله',
    clientEmail: 'kareem.abdullah@example.com',
    phone: '01234567890',
    title: 'استفسار وشكوى حول صعوبة تعديل تواريخ الحجز',
    description:
      'حاولت تعديل تاريخ بدء الحجز قبل موعده بـ 5 أيام ولم أجد خياراً لتعديل التواريخ مباشرة من صفحة حجوزاتي، واضطررت لإلغاء الطلب وإعادة الحجز.',
    booking: null,
    status: 'closed',
    adminNotes:
      'تم التواصل مع العميل وتوضيح آلية تعديل الحجز، وإغلاق الشكوى بعد إتمام حجزه الجديد بنجاح.',
    createdAt: '2026-12-01 10:00',
    updatedAt: '2026-12-04 18:10',
  },
  {
    id: 'cmp-505',
    code: 'CMP-2026-505',
    type: 'booking',
    clientId: 'usr-4',
    clientName: 'ندى منصور',
    clientEmail: 'nada.mansour@example.com',
    phone: '01556789012',
    title: 'إضاءة الواجهة الرئيسية تحتاج إلى صيانة',
    description:
      'إضاءة اللوحة العلوية لمتجر البوب أب لا تعمل في الفترة المسائية، مما يقلل من وضوح العلامة التجارية للزوار داخل المول.',
    booking: {
      id: 'bk-103',
      code: 'SPT-2026-755',
      spaceId: 'sp-3',
      spaceTitle: 'مساحة Pop-up Store في مول العرب',
      spaceCity: 'الجيزة، 6 أكتوبر',
      startDate: '2026-09-10',
      endDate: '2026-09-15',
    },
    status: 'in_progress',
    adminNotes: 'جاري التنسيق مع إدارة مول العرب لاستبدال كشافات الواجهة الليلة.',
    createdAt: '2026-12-19 19:20',
    updatedAt: '2026-12-20 10:00',
  },
]

