export default function ProductSkeleton() {
  return (
    <div
      className="overflow-hidden rounded-xl shadow-[0_1px_4px_rgba(0,0,0,0.16)] flex flex-col h-full border animate-pulse"
      aria-hidden="true"
    >
      <div className="pt-14 px-6">
        {/* imagen */}
        <div className="w-full aspect-[232/176] rounded-lg bg-[#E3E8E6]" />
        {/* marca */}
        <div className="h-3 w-1/3 rounded bg-[#E3E8E6] my-4" />
        {/* título (2 líneas) */}
        <div className="h-3.5 w-full rounded bg-[#E3E8E6] mb-2" />
        <div className="h-3.5 w-2/3 rounded bg-[#E3E8E6]" />
      </div>

      <div className="px-6 pb-6 mt-auto">
        {/* despacho / retiro */}
        <div className="flex gap-5 my-4">
          <div className="h-3 w-16 rounded bg-[#E3E8E6]" />
          <div className="h-3 w-14 rounded bg-[#E3E8E6]" />
        </div>
        {/* precio */}
        <div className="h-6 w-24 rounded bg-[#E3E8E6] mt-6 mb-4" />
        {/* botón */}
        <div className="h-10 w-full rounded-lg bg-[#E3E8E6]" />
      </div>
    </div>
  );
}