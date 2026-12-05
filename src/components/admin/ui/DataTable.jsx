import EmptyState from './EmptyState'

export default function DataTable({
  columns = [],
  data = [],
  emptyTitle = 'لا توجد بيانات مطابقة',
  emptyDescription = 'جرب تغيير معايير البحث أو التصفية لعرض النتائج.',
}) {
  if (data.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-right text-xs sm:text-sm">
        <thead className="bg-neutral-50 text-neutral-500 font-bold border-y border-neutral-100">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className={`py-3.5 px-4 whitespace-nowrap ${col.headerClassName || ''}`}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-100">
          {data.map((row, rowIndex) => (
            <tr
              key={row.id || row.code || rowIndex}
              className="hover:bg-neutral-50/70 transition-colors"
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={`py-3.5 px-4 ${col.cellClassName || ''}`}
                >
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

