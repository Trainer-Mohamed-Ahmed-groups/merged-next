import Link from "next/link";

interface NavItem { path: string, name: string, id: number }
const Nav = () => {
    const items: NavItem[] = [
        { path: "/", name: "Home", id: 1 },
        { path: "/products", name: "Products", id: 2 },
        { path: "/about", name: "About", id: 3 },
        { path: "/contact", name: "Contact", id: 4 },
        { path: "/users", name: "Users", id: 5 },
    ]
    return (
        <nav className="my-4 py-4 bg-gray-400">
            <ul className="flex gap-4 justify-center">
                {
                    items.map(item =>
                        <li key={item.id}>
                            <Link className="text-blue-500 font-semibold" href={item.path}>{item.name}</Link>
                        </li>
                    )
                }
            </ul>
        </nav>
    );
}

export default Nav;
