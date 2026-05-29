'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { CartDrawer } from '@/components/cart-drawer'
import { ProductCard } from '@/components/product-card'
import { products } from '@/lib/data'
import { Button } from '@/components/ui/button'

function ShopContent() {
  const searchParams = useSearchParams()
  const category = searchParams.get('category')

  const filteredProducts = category
    ? products.filter((p) => p.category === category)
    : products

  const categories = ['all', 'rings', 'necklaces', 'earrings', 'bracelets']

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="font-serif text-3xl md:text-4xl mb-4">
          {category
            ? category.charAt(0).toUpperCase() + category.slice(1)
            : 'All Jewelry'}
        </h1>
        <p className="text-muted-foreground">
          {filteredProducts.length} piece
          {filteredProducts.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {categories.map((cat) => {
          const isActive =
            (cat === 'all' && !category) || cat === category
          return (
            <Button
              key={cat}
              variant={isActive ? 'default' : 'outline'}
              size="sm"
              asChild
            >
              <a href={cat === 'all' ? '/shop' : `/shop?category=${cat}`}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </a>
            </Button>
          )
        })}
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-muted-foreground">No products found.</p>
        </div>
      )}
    </div>
  )
}

export default function ShopPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <CartDrawer />
      <main className="flex-1">
        <Suspense fallback={<div className="text-center py-20">Loading...</div>}>
          <ShopContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
