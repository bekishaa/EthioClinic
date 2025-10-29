"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Icons } from '@/components/icons';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login, users } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate network delay
    setTimeout(() => {
      const loginSuccess = login(email, password);

      if (loginSuccess) {
        toast({
          title: 'Login Successful',
          description: `Welcome back!`,
        });
        router.push('/');
      } else {
        toast({
          variant: 'destructive',
          title: 'Login Failed',
          description: 'Invalid email or password. Please try again.',
        });
        setIsLoading(false);
      }
    }, 1000);
  };

  const handleQuickLogin = (email: string) => {
    setEmail(email);
    setPassword('password123'); // Use a dummy password
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-secondary">
      <div className="w-full max-w-4xl p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="text-center md:text-left">
                <div className="flex justify-center md:justify-start items-center gap-4 mb-4">
                    <Icons.logo className="w-12 h-12 text-primary" />
                    <h1 className="text-4xl font-headline font-bold">EthioClinic</h1>
                </div>
                <p className="text-muted-foreground">
                   A comprehensive clinic management system designed for modern healthcare.
                </p>
            </div>
            <div>
              <Card className="w-full max-w-sm mx-auto">
                <CardHeader>
                  <CardTitle>Login</CardTitle>
                  <CardDescription>Enter your credentials to access your account.</CardDescription>
                </CardHeader>
                <form onSubmit={handleLogin}>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="user@clinic.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <Input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </div>
                  </CardContent>
                  <CardFooter className="flex flex-col gap-4">
                    <Button type="submit" className="w-full" disabled={isLoading}>
                      {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      Login
                    </Button>
                    <div className='w-full'>
                        <p className="text-xs text-muted-foreground text-center mb-2">Or quick login as:</p>
                        <div className="grid grid-cols-2 gap-2">
                           {users.slice(0, 4).map(user => (
                             <Button key={user.id} variant="outline" size="sm" onClick={() => handleQuickLogin(user.email)}>
                                {user.role.split(' ')[0]}
                            </Button>
                           ))}
                        </div>
                    </div>
                  </CardFooter>
                </form>
              </Card>
            </div>
        </div>
      </div>
    </div>
  );
}
