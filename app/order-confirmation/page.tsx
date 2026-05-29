'use client'

import { Suspense } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { CheckCircle2 } from 'lucide-react'
import { Header } from '@/components/header'
import { CartDrawer } from '@/components/cart-drawer'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'

function OrderConfirmationContent() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get('orderId') || 'ORD-DEMO'

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <CartDrawer />

      <main className="flex-1 flex items-center justify-center py-20">
        <div className="text-center max-w-md px-4">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-muted rounded-full mb-6">
            <CheckCircle2 className="h-8 w-8" />
          </div>

          <h1 className="font-serif text-3xl md:text-4xl mb-4">
            Thank You for Your Order
          </h1>

          <p className="text-muted-foreground mb-2">
            Order #{orderId}
          </p>

          <p className="text-muted-foreground mb-8">
            We&apos;ve received your order and will begin preparing it shortly.
            You&apos;ll receive an email confirmation with tracking details once
            your order ships.
          </p>

          <div className="space-y-3">
            <Button asChild className="w-full">
              <Link href="/shop">Continue Shopping</Link>
            </Button>
            <Button variant="outline" asChild className="w-full">
              <Link href="/orders">View Orders</Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default function OrderConfirmationPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          Loading...
        </div>
      }
    >
      <OrderConfirmationContent />
    </Suspense>
  )
}
