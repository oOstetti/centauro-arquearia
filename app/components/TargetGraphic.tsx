export default function TargetGraphic() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute right-[-145px] top-1/2 hidden h-[590px] w-[590px] -translate-y-1/2 opacity-70 lg:block">
      <div className="absolute inset-0 rounded-full border border-black/10" />
      <div className="absolute inset-[70px] rounded-full border border-black/10" />
      <div className="absolute inset-[140px] rounded-full border border-black/15" />
      <div className="absolute inset-[210px] rounded-full border border-[#a47d35]/60" />
      <div className="absolute inset-[275px] rounded-full bg-[#a47d35]" />
      <div className="absolute left-[-120px] top-1/2 h-px w-[490px] -translate-y-1/2 rotate-[-12deg] bg-gradient-to-r from-transparent via-black/30 to-[#a47d35]" />
    </div>
  );
}
