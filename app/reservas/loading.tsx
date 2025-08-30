export default function Loading() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center p-6">
      <div role="status" className="flex flex-col items-center gap-3">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-t-blue-600 border-gray-200" />
        <span className="text-sm text-gray-600">Cargando reservas…</span>
      </div>
    </div>
  )
}
