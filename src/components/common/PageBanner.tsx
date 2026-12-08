import React, { ReactNode } from 'react';

interface PageBannerProps {
  imageSrc: string;
  imageLayout?: 'split' | 'achievement';
  children: ReactNode;
}

export const PageBanner: React.FC<PageBannerProps> = ({ imageSrc, imageLayout = 'split', children }) => (
  <section className={`relative isolate h-[560px] overflow-hidden border-b border-[#E5EAF2] text-[#26344D] sm:h-[500px] md:h-[360px] ${
    imageLayout === 'achievement'
      ? 'flex items-center bg-gradient-to-b from-[#F4F7FC] via-[#F4F7FC] to-[#FAF8F5] px-4 sm:px-6'
      : 'bg-gradient-to-r from-[#F4F7FC] via-[#F4F7FC] to-[#FAF8F5]'
  }`}>
    {imageLayout === 'achievement' ? (
      <>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full select-none banner-image-fade md:w-[70%] lg:w-[64%]"
        >
          <img
            src={imageSrc}
            alt=""
            decoding="sync"
            className="h-full w-full object-contain object-right opacity-100"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F4F7FC]/92 via-[#F4F7FC]/70 to-transparent md:hidden" aria-hidden="true" />
        <div className="relative z-10 mx-auto w-full max-w-7xl space-y-4 text-left">
          {children}
        </div>
      </>
    ) : (
      <div className="mx-auto grid h-full w-full max-w-7xl grid-rows-[minmax(0,1fr)_minmax(0,0.42fr)] px-4 sm:px-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:grid-rows-1">
        <div className="relative z-10 flex min-h-0 flex-col justify-center gap-2.5 py-5 text-left sm:gap-3 md:py-6">
          {children}
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none relative min-h-0 select-none banner-image-fade"
        >
          <img
            src={imageSrc}
            alt=""
            decoding="sync"
            className="block h-full w-full object-contain object-center opacity-100 md:object-right"
          />
        </div>
      </div>
    )}
  </section>
);
