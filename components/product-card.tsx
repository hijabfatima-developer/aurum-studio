'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Product } from '@/lib/types'
import { useCartStore } from '@/lib/store'
import { Button } from '@/components/ui/button'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    if (product.sizes && product.sizes.length > 0) {
      // If product has sizes, redirect to product page
      window.location.href = `/product/${product.id}`
      return
    }
    addItem(product)
  }

  return (
    <div className="group">
      <Link href={`/product/${product.id}`}>
        <div className="relative aspect-square bg-muted overflow-hidden mb-4">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          {!product.inStock && (
            <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
              <span className="text-sm tracking-wide">Sold Out</span>
            </div>
          )}
        </div>
        <div className="space-y-1">
          <h3 className="font-serif text-lg">{product.name}</h3>
          <p className="text-muted-foreground">
            ${product.price.toLocaleString()}
          </p>
        </div>
      </Link>
      {product.inStock && (
        <Button
          variant="outline"
          className="w-full mt-3 opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={handleAddToCart}
        >
          {product.sizes ? 'Select Size' : 'Add to Cart'}
        </Button>
      )}
    </div>
  )
}
