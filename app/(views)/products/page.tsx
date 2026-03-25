"use client"
import { Product } from "@/interface/product"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function page() {
    const [products, setProducts] = useState<Product[]>([] as Product[])

    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
            .then(res => res.json())
            .then(res => setProducts(res))
    }, [])
    console.log(products)
    return (
        <div>
            <ul>
                {
                    products.map(product =>
                        <li key={product.id} className="list-decimal">
                            <Link href={'/products/' + product.id}>{product.title}</Link>
                        </li>
                    )
                }
            </ul>
        </div>
    )
}
