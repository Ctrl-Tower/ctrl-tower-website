import Image from 'next/image';

export default function ComplianceDashboard() {
  return (
    <div className="relative w-full">
      <Image
        src="/compliance-dashboard.png"
        alt="Compliance Dashboard"
        width={600}
        height={400}
        className="w-full h-auto rounded-xl"
        quality={100}
        priority
        unoptimized
        style={{ 
          objectFit: 'contain',
          imageRendering: 'crisp-edges'
        } as React.CSSProperties}
      />
    </div>
  );
}
