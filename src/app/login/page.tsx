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
  
  const handleQuickLogin = (role: 'admin' | 'doctor' | 'receptionist') => {
      let credentials = { email: '', password: 'password' };
      if (role === 'admin') credentials.email = 'admin@clinic.com';
      if (role === 'doctor') credentials.email = 'almaz@clinic.com';
      if (role === 'receptionist') credentials.email = 'abebe@clinic.com';
      
      setEmail(credentials.email);
      setPassword(credentials.password);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="relative w-full max-w-4xl lg:max-w-5xl xl:max-w-6xl h-[700px] bg-white rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        
        {/* Left Side */}
        <div className="relative hidden md:block">
            <Image
                src="https://picsum.photos/seed/clinic-hallway/1200/1400"
                alt="A modern clinic hallway"
                fill
                className="object-cover"
                data-ai-hint="modern clinic hallway"
            />
            <div className="absolute inset-0 bg-slate-900/70 p-12 text-white flex flex-col justify-between">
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

        {/* Right Side */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
          <div className="w-full max-w-md mx-auto">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back!</h1>
            <p className="text-gray-600 mb-8">Please enter your credentials to sign in.</p>
            
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    className="h-12 text-base"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
              </div>
              <div className="space-y-2 relative">
                <div className="flex items-center justify-between">
                    <Label htmlFor="password">Password</Label>
                     <a href="#" className="text-sm text-primary hover:underline">
                        Forgot Password?
                    </a>
                </div>
                <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    className="h-12 text-base"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-9 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>

              <Button type="submit" className="w-full h-12 rounded-lg text-base" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Sign In
              </Button>
              
              <div className="text-center">
                 <p className="text-sm text-gray-600">
                  Don't have an Account? <a href="#" className="text-primary hover:underline font-medium">Sign up</a>
                </p>
              </div>
            </form>
            
            <div className="mt-8">
                <p className="text-center text-xs text-gray-500 mb-2">Quick Logins (for demo)</p>
                <div className="flex justify-center gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleQuickLogin('admin')}>Admin</Button>
                    <Button variant="outline" size="sm" onClick={() => handleQuickLogin('doctor')}>Doctor</Button>
                    <Button variant="outline" size="sm" onClick={() => handleQuickLogin('receptionist')}>Receptionist</Button>
                </div>
            </div>
           </div>
          </div>
      </div>
    </div>
  );
}
