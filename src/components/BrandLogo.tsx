const COMPANY_INFO = {
  name: "Sach Solar Energy",
  phone: "9416801584",
  email: "sachsolarenergy14@gmail.com",
  address: "Amin Road, Kurukshetra, Haryana",
};
const DEFAULT_LOGO_PATH = "";

interface BrandLogoProps {
  logoUrl: string | null;
  variant?: 'header' | 'hero' | 'about' | 'footer';
  className?: string;
}

export function BrandLogo({ logoUrl, variant = 'header', className = '' }: BrandLogoProps) {
  const src = logoUrl || DEFAULT_LOGO_PATH;

  if (variant === 'header') {
    return (
      <span className={`inline-flex items-center justify-center bg-white rounded-md p-0.5 shrink-0 ${className}`}>
        <img
          src={src}
          alt={`${COMPANY_INFO.name} – ${COMPANY_INFO.tagline}`}
          className="h-11 w-11 sm:h-12 sm:w-12 object-contain select-none"
        />
      </span>
    );
  }

  if (variant === 'hero') {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-2xl bg-white p-2.5 shadow-xl ring-1 ring-white/40 ${className}`}
      >
        <img
          src={src}
          alt={`${COMPANY_INFO.name} – ${COMPANY_INFO.tagline}`}
          className="h-24 w-24 sm:h-28 sm:w-28 object-contain select-none"
        />
      </span>
    );
  }

  if (variant === 'about') {
    return (
      <span className={`inline-flex items-center justify-center bg-white ${className}`}>
        <img
          src={src}
          alt={`${COMPANY_INFO.name} – ${COMPANY_INFO.tagline}`}
          className="h-44 w-44 sm:h-52 sm:w-52 object-contain select-none"
        />
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center justify-center rounded-xl bg-white p-2.5 shadow-md ${className}`}
    >
      <img
        src={src}
        alt={`${COMPANY_INFO.name} – ${COMPANY_INFO.tagline}`}
        className="h-24 w-24 sm:h-28 sm:w-28 object-contain select-none"
      />
    </span>
  );
}
