export default function layout({ children }: Readonly<{ children: React.ReactNode; }>) {
    return (
        <div>
            <h1 className="text-4xl text-center font-black">Products</h1>
            {children}
        </div>
    )
}
