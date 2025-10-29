
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Icons } from '@/components/icons';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Eye, EyeOff } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function SignupPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { addUser, login } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      try {
        // In a real app, this would be an API call to your backend
        // For now, we use the mock context
        addUser({
          name: fullName,
          email: email,
          role: "Doctor", // Default role for new signups
          department: "General",
          phone: "N/A"
        });
        
        toast({
          title: "Account Created",
          description: "Your account has been successfully created. Logging you in...",
        });

        // Automatically log the user in
        const loginSuccess = login(email);
        if (loginSuccess) {
            router.push('/');
        } else {
            // This case should ideally not happen if addUser is successful
            router.push('/login');
        }

      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'Sign-up Failed',
          description: error instanceof Error ? error.message : "An unknown error occurred.",
        });
        setIsLoading(false);
      }
    }, 1000);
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
                <h1 className="text-3xl font-bold text-center mb-4">Create Account</h1>

                <div className="flex justify-center gap-4 mb-4">
                    <Button variant="outline" className="w-full">
                        <Icons.google className="mr-2 h-5 w-5"/>
                        Sign up with Google
                    </Button>
                    <Button variant="outline" className="w-full">
                        <Icons.facebook className="mr-2 h-5 w-5"/>
                        Sign up with Facebook
                    </Button>
                </div>
                <div className="flex items-center my-4">
                    <div className="flex-grow border-t border-gray-300"></div>
                    <span className="mx-4 text-xs text-gray-500">-OR-</span>
                    <div className="flex-grow border-t border-gray-300"></div>
                </div>

                <form onSubmit={handleSignup} className="grid gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="fullName">Full Name</Label>
                        <Input
                            id="fullName"
                            type="text"
                            placeholder="John Doe"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            required
                        />
                    </div>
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
                        <Label htmlFor="password">Password</Label>
                        <Input 
                            id="password" 
                            type={showPassword ? 'text' : 'password'}
                            placeholder='••••••••'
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
                    <Button type="submit" className="w-full mt-4" disabled={isLoading}>
                        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Create Account
                    </Button>
                </form>

                <div className="mt-6 text-center text-sm">
                    Already have an Account?{" "}
                    <Link href="/login" className="underline text-primary font-medium">
                        Log in
                    </Link>
                </div>
            </div>
       </div>
    </div>
  )
}
