"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/orders", label: "All Orders" },
  { href: "/ad-spend", label: "Ad Spend" }
];

export default function Sidebar({ products }: { products: { id: number; name: string }[] }) {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <h1>Merch COD</h1>
      <nav>
        {items.map((item) => (
          <Link key={item.href} href={item.href} className={pathname === item.href ? "active" : ""}>
            {item.label}
          </Link>
        ))}
        <div style={{ marginTop: 12, fontSize: ".85rem", opacity: 0.8 }}>Products</div>
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className={pathname === `/products/${product.id}` ? "active" : ""}
          >
            {product.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
