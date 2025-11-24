'use client'

import * as React from 'react'
import * as ToastPrimitives from '@radix-ui/react-toast'
import { cva, type VariantProps } from 'class-variance-authority'
import { X } from 'lucide-react'

import { cn } from '@/lib/utils'

const ToastProvider = ToastPrimitives.Provider

const ToastViewport = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Viewport>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Viewport>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Viewport
    ref={ref}
    className={cn(
      'fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]',
      className
    )}
    {...props}
  />
))
ToastViewport.displayName = ToastPrimitives.Viewport.displayName

const toastVariants = cva(
  'group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full',
  {
    variants: {
      variant: {
        default: 'border bg-background text-foreground',
        destructive:
          'destructive group border-destructive bg-destructive text-destructive-foreground',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

const Toast = React.forwardRef<
  HTMLLIElement,
  Omit<React.ComponentPropsWithoutRef<typeof ToastPrimitives.Root>, 'asChild'> &
    VariantProps<typeof toastVariants> & {
      title?: string
      description?: string
      action?: React.ReactNode
    }
>(({ className, variant, title, description, action, ...props }, ref) => {
  const { dismiss } = useToast()

  return (
    <ToastPrimitives.Root
      ref={ref}
      className={cn(toastVariants({ variant }), className)}
      {...props}
    >
      <div className="flex items-start">
        <div className="flex-1">
          {title && (
            <div className="font-medium">
              {title}
            </div>
          )}
          {description && (
            <div className="text-sm opacity-90">
              {description}
            </div>
          )}
        </div>
        <button
          onClick={() => dismiss()}
          className="ml-4 p-1 rounded-md opacity-50 hover:opacity-100 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-primary"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      {action}
    </ToastPrimitives.Root>
  )
})


const Toaster = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.ToastViewport>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.ToastViewport>
>(({ className, ...props }, ref) => {
  return (
    <ToastPrimitives.Provider>
      <ToastViewport ref={ref} className={className} {...props} />
    </ToastPrimitives.Provider>
  )
})
Toaster.displayName = 'Toaster'

function useToast() {
  const [toasts, setToasts] = React.useState<Array<{
    id: string
    title?: string
    description?: string
    action?: React.ReactNode
    variant?: 'default' | 'destructive'
  }>>([])

  const toast = React.useCallback(({
    title,
    description,
    action,
    variant = 'default',
  }: {
    title?: string
    description?: string
    action?: React.ReactNode
    variant?: 'default' | 'destructive'
  }) => {
    const id = Math.random().toString(36).substring(2, 9)
    setToasts((toasts) => [...toasts, { id, title, description, action, variant }])
    return id
  }, [])

  const dismiss = React.useCallback((id?: string) => {
    if (id) {
      setToasts((toasts) => toasts.filter((toast) => toast.id !== id))
    } else {
      setToasts([])
    }
  }, [])

  return {
    toasts,
    toast,
    dismiss,
  }
}

export {
  Toast,
  Toaster,
  toastVariants,
  useToast,
  ToastProvider,
  ToastViewport,
}
