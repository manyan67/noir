import { Link } from 'react-router-dom'

export function DeviceMockup({ children, device }: { children: React.ReactNode; device: 'desktop' | 'tablet' | 'mobile' }) {
  const deviceStyles = {
    desktop: 'w-[900px] h-[600px] bg-[#191C20] rounded-[20px] p-[12px] border border-[#25282D] shadow-2xl relative',
    tablet: 'w-[500px] h-[700px] bg-[#191C20] rounded-[30px] p-[8px] border border-[#25282D] shadow-2xl relative',
    mobile: 'w-[320px] h-[600px] bg-[#191C20] rounded-[40px] p-[6px] border border-[#25282D] shadow-2xl relative',
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div className={deviceStyles[device as keyof typeof deviceStyles]}>
        <div className="absolute top-4 left-1/2 -translate-x-1/2 flex gap-2">
          <div className="w-3 h-3 rounded-full bg-[#5B5B5B]" />
          <div className="w-3 h-3 rounded-full bg-[#5B5B5B]" />
          <div className="w-3 h-3 rounded-full bg-[#5B5B5B]" />
        </div>
        <div className="h-full overflow-hidden rounded-[8px] bg-[#090A0C] flex items-center justify-center">
          {children}
        </div>
      </div>
    </div>
  )
}