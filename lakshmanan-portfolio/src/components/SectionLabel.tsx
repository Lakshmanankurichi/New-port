export default function SectionLabel({ left, right }: { left: string; right?: string }) {
  return (
    <div className="flex justify-between text-xs sm:text-[13px] tracking-[0.14em] uppercase text-neutral-500 mb-6 sm:mb-8">
      <span>{left}</span>{right && <span>{right}</span>}
    </div>
  )
}
