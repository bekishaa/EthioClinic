"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Icons } from '@/components/icons';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Mail, Lock } from 'lucide-react';
import Image from 'next/image';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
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

  return (
    <div className="flex min-h-screen items-center justify-center bg-background relative overflow-hidden">
        {/* Background shapes */}
        <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 bg-blue-200/50 rounded-full filter blur-3xl"></div>
        <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-blue-200/50 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-1/4 h-1/4 bg-blue-100/50 rounded-full filter blur-3xl"></div>


        <div className="relative z-10 w-full max-w-4xl p-4">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-2">
                
                <div className="hidden md:block relative">
                    <Image
                        src="https://picsum.photos/seed/doctor-ui/800/1000"
                        alt="Doctor using a digital interface"
                        width={800}
                        height={1000}
                        className="object-cover w-full h-full"
                        data-ai-hint="doctor digital interface"
                    />
                    <div className="absolute inset-0 bg-primary/20"></div>
                    <div className="absolute inset-0 flex flex-col justify-between p-8">
                       <div className="w-4/5 h-16 border-t-4 border-l-4 border-blue-800 rounded-tl-2xl"></div>
                       <div className="w-4/5 h-16 border-b-4 border-l-4 border-blue-400 rounded-bl-2xl self-end"></div>
                    </div>
                </div>

                <div className="p-8 md:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-8">
                        <Icons.logo className="w-10 h-10 text-primary" />
                        <h1 className="text-2xl font-bold text-gray-700">EthioClinic</h1>
                    </div>
                    
                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <Input
                                id="email"
                                type="email"
                                placeholder="Enter Your Email"
                                className="pl-10 h-12 rounded-lg bg-gray-100 border-gray-300"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <Input
                                id="password"
                                type="password"
                                placeholder="Enter Password"
                                className="pl-10 h-12 rounded-lg bg-gray-100 border-gray-300"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <Button type="submit" className="w-full h-12 rounded-lg bg-primary hover:bg-primary/90 text-base" disabled={isLoading}>
                            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            SIGN IN
                        </Button>
                        <div className="text-center">
                            <a href="#" className="text-sm text-primary hover:underline">
                                Forgot Password?
                            </a>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
  );
}
