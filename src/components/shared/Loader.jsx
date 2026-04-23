export function Loader({ label = 'Loading...' }) {
  return (
    <div className="flex min-h-[220px] flex-col items-center justify-center gap-3 text-[#072635]">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#bdece6] border-t-[#00c8a8]" />
      <p className="text-sm text-[#707070]">{label}</p>
    </div>
  )
}
