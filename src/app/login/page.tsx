
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Icons } from '@/components/icons';
import { useToast } from '@/hooks/use-toast';
import { Loader2, EyeOff, Eye } from 'lucide-react';
import Image from 'next/image';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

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
  
  const handleQuickLogin = (role: 'admin' | 'doctor' | 'receptionist' | 'labtech' | 'pharmacist') => {
      let credentials = { email: '', password: 'password' };
      if (role === 'admin') credentials.email = 'admin@clinic.com';
      if (role === 'doctor') credentials.email = 'almaz@clinic.com';
      if (role === 'receptionist') credentials.email = 'abebe@clinic.com';
      if (role === 'labtech') credentials.email = 'sara@clinic.com';
      if (role === 'pharmacist') credentials.email = 'yonas@clinic.com';
      
      setEmail(credentials.email);
      setPassword(credentials.password);
  };

  return (
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2 xl:min-h-screen">
      <div className="relative hidden bg-gray-100 lg:block">
        <Image
          src="https://picsum.photos/seed/modern-clinic/1200/800"
          alt="Image"
          fill
          className="object-cover"
          data-ai-hint="modern clinic"
        />
        <div className="absolute inset-0 bg-slate-900/60 p-12 text-white flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3">
                <Icons.logo className="w-8 h-8" />
                <h1 className="text-2xl font-bold font-headline">EthioClinic</h1>
              </div>
              <p className="mt-4 text-lg max-w-md">The future of clinic management. Streamlined, efficient, and intelligent.</p>
            </div>
            <div className="text-sm">
                © {new Date().getFullYear()} EthioClinic Inc. All rights reserved.
            </div>
        </div>
      </div>
      <div className="flex items-center justify-center py-12">
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
            <h1 className="text-3xl font-bold">Login</h1>
            <p className="text-balance text-muted-foreground">
              Enter your email below to login to your account
            </p>
          </div>
          <form onSubmit={handleLogin} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-2 relative">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
                <a
                  href="#"
                  className="ml-auto inline-block text-sm underline"
                >
                  Forgot your password?
                </a>
              </div>
              <Input 
                id="password" 
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
               <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-8 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Login
            </Button>
          </form>

          <div className="mt-4 text-center text-sm">
            <p className="text-center text-xs text-gray-500 mb-2">Quick Logins (for demo)</p>
            <div className="flex flex-wrap justify-center gap-2">
                <Button variant="outline" size="sm" onClick={() => handleQuickLogin('admin')}>Admin</Button>
                <Button variant="outline" size="sm" onClick={() => handleQuickLogin('doctor')}>Doctor</Button>
                <Button variant="outline" size="sm" onClick={() => handleQuickLogin('receptionist')}>Receptionist</Button>
                <Button variant="outline" size="sm" onClick={() => handleQuickLogin('labtech')}>Lab Tech</Button>
                <Button variant="outline" size="sm" onClick={() => handleQuickLogin('pharmacist')}>Pharmacist</Button>
            </div>
          </div>

          <div className="mt-4 text-center text-sm">
            Don&apos;t have an account?{" "}
            <a href="#" className="underline">
              Sign up
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
