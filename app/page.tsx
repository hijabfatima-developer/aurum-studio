import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { CartDrawer } from '@/components/cart-drawer'
import { ProductCard } from '@/components/product-card'
import { products } from '@/lib/data'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export default function HomePage() {
  const featuredProducts = products.filter((p) => p.featured)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <CartDrawer />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center bg-muted">
          <Image
            src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1920&h=1080&fit=crop"
            alt="Handmade jewelry collection"
            fill
            className="object-cover opacity-90"
            priority
          />
          <div className="absolute inset-0 bg-background/30" />
          <div className="relative z-10 text-center px-4 max-w-2xl">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-wide mb-6 text-balance">
              Handcrafted with Intention
            </h1>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Each piece tells a story. Discover jewelry made by hand, designed
              to be treasured for generations.
            </p>
            <Button asChild size="lg" className="min-w-[200px]">
              <Link href="/shop">
                Explore Collection
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl mb-4">
              Featured Pieces
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Our most beloved creations, handpicked for their exceptional
              craftsmanship and timeless beauty.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" asChild>
              <Link href="/shop">View All Products</Link>
            </Button>
          </div>
        </section>

        {/* Story Section */}
        <section className="bg-muted py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative aspect-[4/5] bg-background">
                <Image
                  src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800&h=1000&fit=crop"
                  alt="Artisan crafting jewelry"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="max-w-lg">
                <h2 className="font-serif text-3xl md:text-4xl mb-6">
                  Made by Hand, Made to Last
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    At Aurum Studio, every piece begins as a sketch and ends as
                    a treasured possession. We believe in the beauty of
                    imperfection—the subtle variations that come from human
                    hands working with natural materials.
                  </p>
                  <p>
                    Using ethically sourced metals and stones, our artisans
                    employ time-honored techniques: hand-forging, lost-wax
                    casting, and delicate stone setting. The result is jewelry
                    that carries the warmth of its maker.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl text-center mb-12">
            Shop by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'Rings', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=600&fit=crop' },
              { name: 'Necklaces', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=600&fit=crop' },
              { name: 'Earrings', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=600&fit=crop' },
              { name: 'Bracelets', image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&h=600&fit=crop' },
            ].map((category) => (
              <Link
                key={category.name}
                href={`/shop?category=${category.name.toLowerCase()}`}
                className="group relative aspect-square overflow-hidden"
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-foreground/40 group-hover:bg-foreground/50 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-serif text-xl text-background">
                    {category.name}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
