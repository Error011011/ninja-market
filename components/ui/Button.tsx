
type Variant = "primary" | "secondary";

const variantClasses = {
  primary: "bg-foreground text-background cursor-pointer rounded-full hover:opacity-80 duration-500 focus:outline-none",
  secondary: "bg-border text-foreground hover:bg-accent cursor-pointer rounded-full duration-500 focus:outline-none",
};


type ButtonProps = {
    type: "button" | "submit";
    variant: Variant;
    disabled?: boolean
    loading?: boolean;
    children: React.ReactNode | string;
    className?: string
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

export const Button = ({type, variant, disabled, loading, className, onClick, children}: ButtonProps) => {
  return (
    <button onClick={onClick} className={`px-lg py-md ${variantClasses[variant]} ${className ?? ""} font-mono uppercase text-[14px]`} type={type} disabled={loading || disabled}>
      {children}
    </button>
  )
}