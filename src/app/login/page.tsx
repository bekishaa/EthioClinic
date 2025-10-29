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
    <div className="flex min-h-screen items-center justify-center bg-[hsl(225,100%,95%)] p-4">
      <main className="w-full max-w-4xl">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-2">
          
          <div className="p-8 md:p-12 flex flex-col justify-center bg-[hsl(250,80%,96%)] text-center">
             <div className="bg-white/60 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6 self-center">
                <Icons.logo className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-xl font-bold text-gray-700 mb-4">We at EthioClinic are always fully focused on helping you.</h2>
            <div className="relative aspect-square max-w-xs mx-auto">
              <Image
                  src="https://picsum.photos/seed/stethoscope3d/500/500"
                  alt="Stethoscope illustration"
                  fill
                  className="object-contain"
                  data-ai-hint="3d stethoscope illustration"
              />
            </div>
          </div>

          <div className="p-8 md:p-12 flex flex-col justify-center">
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Sign In</h1>
            <p className="text-gray-600 mb-6 text-sm">Welcome back! Please enter your details.</p>
            
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-gray-600">Email</Label>
                <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    className="h-12 rounded-lg bg-gray-100 border-transparent focus:bg-white focus:border-primary focus:ring-primary/50"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
              </div>
              <div className="space-y-2 relative">
                <Label htmlFor="password">Password</Label>
                <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    className="h-12 rounded-lg bg-gray-100 border-transparent focus:bg-white focus:border-primary focus:ring-primary/50"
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

              <div className="flex items-center justify-between">
                 <div className="flex items-center">
                    {/* Checkbox can go here if needed */}
                </div>
                <a href="#" className="text-sm text-primary hover:underline">
                  Forgot Password?
                </a>
              </div>

              <Button type="submit" className="w-full h-12 rounded-lg bg-primary hover:bg-primary/90 text-base" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Sign In
              </Button>
              
              <div className="text-center">
                 <p className="text-sm text-gray-600">
                  Don't have an Account? <a href="#" className="text-primary hover:underline font-medium">Sign up</a>
                </p>
              </div>
            </form>
            
            <div className="mt-6">
                <p className="text-center text-xs text-gray-500 mb-2">Quick Logins (for demo)</p>
                <div className="flex justify-center gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleQuickLogin('admin')}>Admin</Button>
                    <Button variant="outline" size="sm" onClick={() => handleQuickLogin('doctor')}>Doctor</Button>
                    <Button variant="outline" size="sm" onClick={() => handleQuickLogin('receptionist')}>Receptionist</Button>
                </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
