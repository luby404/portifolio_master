export default function Button({children, line=false, className="rounded-md", ...props}){


    return (
        <button className={
            line?`flex items-center gap-2 border border-gray-500 text-sm py-2 px-4 cursor-pointer ${className}`:
            `flex items-center gap-2 bg-primary py-2 px-4 text-sm text-secondary cursor-pointer ${className}`} {...props}>
            {children}
        </button>
    )
}