import React from "react";
import Image from "next/image";

export const SocialProof: React.FC = () => {
  return (
    <div className="bg-white py-4 shadow-sm">
      <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="text-2xl font-extrabold">4.9</div>
          <div>
            <div className="text-sm font-semibold">Excellent</div>
            <div className="text-xs text-gray-500">1,200+ reviews</div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* press/partner logos (keep small) */}
          <Image src="/firstdrip-favicons2/site.webmanifest" alt="partner" width={40} height={24} />
          <Image src="/firstdrip-favicons/site.webmanifest" alt="partner" width={40} height={24} />
          <div className="text-sm text-gray-600">Trusted by travellers worldwide</div>
        </div>
      </div>
    </div>
  );
};
