import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { Header } from '@/components/header';
import { Toaster } from '@/components/ui/toaster';
import { AppProviders } from '@/contexts/auth-context';
import { AppSidebar } from '@/components/sidebar';
import { AuthGuard } from '@/hocs/with-auth';

export const metadata: Metadata = {
  title: 'EthioClinic',
  description: 'A Clinic Management System',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&family=Poppins:wght@600;700&family=Source+Code+Pro&display=swap" rel="stylesheet" />
      </head>
      <body className={cn('font-body antialiased', 'min-h-screen w-full bg-background text-foreground')}>
        <AppProviders>
          <AuthGuard>
            <SidebarProvider>
              <AppSidebar />
              <SidebarInset>
                <Header />
                <main className="p-4 sm:p-6 lg:p-8">{children}</main>
              </SidebarInset>
            </SidebarProvider>
          </AuthGuard>
        </AppProviders>
        <Toaster />
      </body>
    </html>
  );
}
