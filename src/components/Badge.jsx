export default function Badge({ children, ...props }) {
    return (
        <div {...props} className="border text-nowrap rounded-md py-1 px-3 text-xs flex justify-center items-center hover:scale-110 transition duration-75">
            {children}
        </div>
    )
}