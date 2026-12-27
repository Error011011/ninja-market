import Link from "next/link";
type Variant = "primary" | "secondary";

const variantClasses = {
  primary: "px-lg py-md bg-foreground text-background cursor-pointer rounded-full hover:opacity-80 duration-500 focus:outline-none",
  secondary: "px-lg py-md hover:bg-border text-foreground bg-accent cursor-pointer rounded-full duration-500 focus:outline-none",
};


type ButtonProps = {
    type?: "button" | "submit";
    variant: Variant;
    href?: string
    disabled?: boolean
    loading?: boolean;
    children: React.ReactNode | string;
    className?: string
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

export const Button = ({type, variant, disabled, loading, className, onClick, href, children}: ButtonProps) => {

  if (href && !disabled && !loading) {
    return (
      <Link href={href} className={`${variantClasses[variant]} ${className ?? ""} inline-flex items-center justify-center  font-mono uppercase text-[14px] text-nowrap`}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={`${variantClasses[variant]} ${className ?? ""} font-mono uppercase text-[14px] text-nowrap`} type={type} disabled={loading || disabled}>
      {children}
    </button>
  )
}