import Image from "next/image";

type WordmarkProps = {
  variant?: "default" | "compact" | "footer";
  className?: string;
};

export function Wordmark({ variant = "default", className = "" }: WordmarkProps) {
  return (
    <a
      href="/"
      className={`group inline-block ${className}`}
      aria-label="Creative Remodeling and Design — Home"
    >
      <Image
        src="/images/brand-logo-horizontal.png"
        alt="Creative Remodeling & Design — Design Build Company"
        width={928}
        height={430}
        priority
        className={
          variant === "footer"
            ? "h-12 w-auto sm:h-14"
            : "h-11 w-auto sm:h-12 lg:h-14"
        }
      />
    </a>
  );
}

export default Wordmark;
