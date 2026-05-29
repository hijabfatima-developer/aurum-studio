'use client'

import { useState, use } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronLeft } from 'lucide-react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { CartDrawer } from '@/components/cart-drawer'
import { products } from '@/lib/data'
import { useCartStore } from '@/lib/store'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export default function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const product = products.find((p) => p.id === id)

  if (!product) {
    notFound()
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <CartDrawer />
      <main className="flex-1">
        <ProductDetails product={product} />
      </main>
      <Footer />
    </div>
  )
}

function ProductDetails({ product }: { product: (typeof products)[0] }) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState<string>('')
  const addItem = useCartStore((state) => state.addItem)

  const handleAddToCart = () => {
    if (product.sizes && !selectedSize) {
      return
    }
    addItem(product, selectedSize || undefined)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back Link */}
      <Link
        href="/shop"
        className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8"
      >
        <ChevronLeft className="h-4 w-4 mr-1" />
        Back to Shop
      </Link>

      <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-square bg-muted">
            <Image
              src={product.images[selectedImage]}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative aspect-square bg-muted ${
                    selectedImage === index
                      ? 'ring-2 ring-foreground'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${product.name} view ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div className="mb-6">
            <p className="text-sm text-muted-foreground mb-2 capitalize">
              {product.category}
            </p>
            <h1 className="font-serif text-3xl md:text-4xl mb-4">
              {product.name}
            </h1>
            <p className="text-2xl">${product.price.toLocaleString()}</p>
          </div>

          <p className="text-muted-foreground leading-relaxed mb-8">
            {product.description}
          </p>

          {/* Size Selector */}
          {product.sizes && (
            <div className="mb-8">
              <label className="text-sm font-medium mb-2 block">Size</label>
              <Select value={selectedSize} onValueChange={setSelectedSize}>
                <SelectTrigger className="w-full max-w-xs">
                  <SelectValue placeholder="Select a size" />
                </SelectTrigger>
                <SelectContent>
                  {product.sizes.map((size) => (
                    <SelectItem key={size} value={size}>
                      Size {size}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Add to Cart */}
          <div className="space-y-4">
            <Button
              size="lg"
              className="w-full max-w-xs"
              onClick={handleAddToCart}
              disabled={!product.inStock || (product.sizes && !selectedSize)}
            >
              {!product.inStock
                ? 'Sold Out'
                : product.sizes && !selectedSize
                  ? 'Select a Size'
                  : 'Add to Cart'}
            </Button>
          </div>

          {/* Additional Info */}
          <div className="mt-auto pt-8 border-t border-border space-y-4 text-sm text-muted-foreground">
            <div>
              <h3 className="font-medium text-foreground mb-1">Shipping</h3>
              <p>Free shipping on orders over $200. Ships within 3-5 business days.</p>
            </div>
            <div>
              <h3 className="font-medium text-foreground mb-1">Returns</h3>
              <p>30-day returns for unworn items in original packaging.</p>
            </div>
            <div>
              <h3 className="font-medium text-foreground mb-1">Care</h3>
              <p>Store in a cool, dry place. Clean with a soft cloth.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
