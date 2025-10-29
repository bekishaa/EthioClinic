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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
    <div className="flex min-h-screen items-center justify-center bg-[#F0F7F7] relative overflow-hidden">
        {/* Background shapes */}
        <div className="absolute top-[-20%] right-[-20%] w-[60vw] h-[60vw] bg-[#DCF0F0] rounded-full opacity-50"></div>
        <div className="absolute bottom-[-30%] left-[-20%] w-[70vw] h-[70vw] bg-[#E6F5F5] rounded-full opacity-50"></div>
        <div className="absolute top-[10%] left-[5%] w-[40vw] h-[40vw] bg-[#D1EBEB] rounded-full opacity-30"></div>


        <div className="relative z-10 w-full max-w-4xl p-4">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden">
                <header className="px-8 py-4 border-b border-gray-200 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <Icons.logo className="w-8 h-8 text-primary" />
                        <h1 className="text-xl font-bold text-gray-700">EthioClinic</h1>
                    </div>
                </header>
                <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="p-8 md:p-12">
                        <Tabs defaultValue="login" className="w-full">
                            <TabsList className="grid w-full grid-cols-2 bg-gray-100">
                                <TabsTrigger value="login">Login</TabsTrigger>
                                <TabsTrigger value="signup" disabled>Sign up</TabsTrigger>
                            </TabsList>
                            <TabsContent value="login">
                                <form onSubmit={handleLogin} className="space-y-6 mt-6">
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                        <Input
                                            id="email"
                                            type="email"
                                            placeholder="Email or phone number"
                                            className="pl-10 h-12 rounded-full bg-gray-50"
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
                                            placeholder="Password"
                                            className="pl-10 h-12 rounded-full bg-gray-50"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <a href="#" className="text-sm text-primary hover:underline">
                                            Forgot your password?
                                        </a>
                                    </div>
                                    <Button type="submit" className="w-full h-12 rounded-full bg-primary hover:bg-primary/90 text-base" disabled={isLoading}>
                                        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                        Login
                                    </Button>
                                </form>
                            </TabsContent>
                        </Tabs>
                    </div>

                    <div className="hidden md:flex items-center justify-center p-8 bg-[#E6F5F5]">
                       <Image
                        src="https://picsum.photos/seed/laptop/600/400"
                        alt="Workspace Illustration"
                        width={400}
                        height={300}
                        className="object-contain"
                        data-ai-hint="isometric laptop"
                        />
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
}
