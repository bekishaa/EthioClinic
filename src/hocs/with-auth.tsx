"use client";

import { useAuth } from '@/contexts/auth-context';
import type { UserRole } from '@/lib/types';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function withAuth<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  allowedRoles: UserRole[]
) {
  const WithAuthComponent: React.FC<P> = (props) => {
    const { currentUser } = useAuth();
    const router = useRouter();

    useEffect(() => {
      // In a real app, you'd probably redirect to a login page
      // if there's no currentUser. For this simulation, we assume
      // a user is always logged in via the AuthProvider default.
    }, [currentUser, router]);

    if (!currentUser) {
      // Or a loading spinner
      return (
        <div className="flex items-center justify-center h-full">
            <p>Loading user...</p>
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
