
"use client";

import { useAuth } from '@/contexts/auth-context';
import type { UserRole } from '@/lib/types';
import { useRouter, usePathname } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, Loader } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { currentUser } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    // Let the app mount and check for user from local storage
    const timer = setTimeout(() => {
        if (!currentUser && !['/login', '/signup'].includes(pathname)) {
            router.push('/login');
        }
        setIsChecking(false);
    }, 200); // A small delay to allow auth context to initialize

    return () => clearTimeout(timer);
  }, [currentUser, pathname, router]);
  
  if (['/login', '/signup'].includes(pathname)) {
    return <>{children}</>;
  }

  if (isChecking || !currentUser) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
          <div className="flex flex-col items-center gap-4">
            <Loader className="w-8 h-8 animate-spin text-primary" />
            <p className="text-muted-foreground">Loading user data...</p>
          </div>
      </div>
    );
  }

  return <>{children}</>;
}


export function withAuth<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  allowedRoles: UserRole[]
) {
  const WithAuthComponent: React.FC<P> = (props) => {
    const { currentUser } = useAuth();
    const router = useRouter();

    if (!currentUser) {
      // AuthGuard should handle the redirect, but this is a fallback.
      return (
        <div className="flex items-center justify-center h-screen bg-background">
            <div className="flex flex-col items-center gap-4">
              <Loader className="w-8 h-8 animate-spin text-primary" />
              <p className="text-muted-foreground">Redirecting to login...</p>
            </div>
        </div>
      );
    }

    if (!allowedRoles.includes(currentUser.role)) {
      return (
        <div className="container mx-auto mt-10">
          <Card className="max-w-md mx-auto border-destructive">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-destructive">
                <AlertTriangle /> Access Denied
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                You do not have permission to view this page. Your current role is{' '}
                <strong>{currentUser.role}</strong>.
              </p>
              <p>
                Required role(s): {allowedRoles.join(', ')}
              </p>
              <Button onClick={() => router.back()}>Go Back</Button>
            </CardContent>
          </Card>
        </div>
      );
    }

    return <WrappedComponent {...props} />;
  };

  WithAuthComponent.displayName = `withAuth(${getDisplayName(WrappedComponent)})`;
  return WithAuthComponent;
}

function getDisplayName(WrappedComponent: React.ComponentType<any>) {
  return WrappedComponent.displayName || WrappedComponent.name || 'Component';
}
