"use client";

import { useState } from "react";

export default function ProductSearch({products = [],value = "",onSelect}) 
{
  const [search, setSearch] = useState(value);
  const [showSuggestions, setShowSuggestions] = useState(false)
  const filteredProducts = products.filter((product) => product.toLowerCase().includes(search.toLowerCase()))

  return (
    <div style={{ position: "relative" }}>
        <input type="text" value={search} placeholder="Search product..." 
            onChange={(e) => {
                setSearch(e.target.value);
                setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
        />
        {showSuggestions && search && (
            <div style={{position: "absolute", background: "white", color: "black", zIndex: 10 }}>
            {filteredProducts.length > 0 ? (
                filteredProducts.map((product, index) => (
                <div key={index}
                    onClick={() => {setSearch(product)
                        setShowSuggestions(false)
                        onSelect(product)
                    }}
                >
                    {product}
                </div>
                ))
            ) : (
                <div style={{ padding: "8px" }}>
                No products found
                </div>
            )}
            </div>
        )}

    </div>
  );
}