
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
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('password');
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
    <div className="w-full min-h-screen bg-background flex items-center justify-center p-4">
       <div className="w-full max-w-4xl shadow-2xl rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
            <div className="bg-accent p-8 md:p-12 text-accent-foreground flex flex-col justify-center items-center text-center">
                 <Icons.logo className="w-16 h-16 text-primary mb-4" />
                 <h2 className="text-2xl font-bold font-headline mb-4">EthioClinic</h2>
                 <p className="text-base max-w-xs">
                     We at EthioClinic are always fully focused on helping you.
                 </p>
                 <div className="mt-8">
                    <Image 
                        src="https://picsum.photos/seed/stethoscope3d/400/400"
                        alt="Stethoscope illustration"
                        width={250}
                        height={250}
                        className="rounded-full"
                        data-ai-hint="3d stethoscope"
                    />
                 </div>
            </div>
            <div className="bg-card p-8 md:p-12 flex flex-col justify-center">
                <h1 className="text-3xl font-bold text-center mb-6">Sign In</h1>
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
                            <Link
                                href="#"
                                className="ml-auto inline-block text-sm text-primary hover:underline"
                            >
                                Forgot your password?
                            </Link>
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
                            className="absolute right-3 top-8 text-muted-foreground hover:text-foreground"
                        >
                            {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                        </button>
                    </div>
                    <Button type="submit" className="w-full mt-4" disabled={isLoading}>
                        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Sign In
                    </Button>
                </form>

                 <div className="mt-4 text-center text-sm">
                    <p className="text-center text-xs text-muted-foreground mb-2">Quick Logins (for demo)</p>
                    <div className="flex flex-wrap justify-center gap-2">
                        <Button variant="outline" size="sm" onClick={() => handleQuickLogin('admin')}>Admin</Button>
                        <Button variant="outline" size="sm" onClick={() => handleQuickLogin('doctor')}>Doctor</Button>
                        <Button variant="outline" size="sm" onClick={() => handleQuickLogin('receptionist')}>Receptionist</Button>
                        <Button variant="outline" size="sm" onClick={() => handleQuickLogin('labtech')}>Lab Tech</Button>
                        <Button variant="outline" size="sm" onClick={() => handleQuickLogin('pharmacist')}>Pharmacist</Button>
                    </div>
                </div>

                <div className="mt-6 text-center text-sm">
                    Don&apos;t have an account?{" "}
                    <Link href="/signup" className="underline text-primary font-medium">
                        Sign up
                    </Link>
                </div>
            </div>
       </div>
    </div>
  )
}
