import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap, Lock, Mail, User, Loader2, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import { resolveAssetUrl } from '@/lib/utils';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState<'admin' | 'student' | 'lecturer'>('student');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const isPlaceholder = !import.meta.env.VITE_SUPABASE_URL || import.meta.env.VITE_SUPABASE_URL.includes('placeholder');

    if (isPlaceholder) {
      toast.success('Registration successful (Mock Mode)! You can now login.');
      navigate('/login');
      setLoading(false);
      return;
    }

    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
      });

      if (authError) throw authError;

      if (authData.user) {
        const { error: profileError } = await supabase
          .from('profiles')
          .insert([
            {
              id: authData.user.id,
              full_name: fullName,
              role: role,
              created_at: new Date().toISOString(),
            },
          ]);

        if (profileError) throw profileError;
      }

      toast.success('Registration successful! Please check your email for verification.');
      navigate('/login');
    } catch (error: any) {
      toast.error(error.message || 'Failed to register');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA] px-4 py-12 font-sans">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center space-x-3 group mb-4">
            <div className="bg-white p-1.5 rounded-xl shadow-sm group-hover:shadow-md transition-all">
              <img 
                src={resolveAssetUrl('/assets/images/logo.png')} 
                alt="FedPoly Ukana Logo" 
                className="h-10 w-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-display font-bold text-xl tracking-tight text-brand-text leading-none uppercase">FedPoly Ukana</span>
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-primary">Portal Access</span>
            </div>
          </Link>
          <h2 className="text-3xl font-display text-brand-text">Create Account</h2>
          <p className="mt-2 text-sm text-brand-text/60">
            Join the Federal Polytechnic Ukana portal
          </p>
        </div>

        <Card className="border-gray-200 shadow-2xl rounded-[2rem] overflow-hidden bg-white">
          <CardHeader className="bg-gray-50/50 border-b border-gray-100 p-8">
            <CardTitle className="text-xl font-display">Get Started</CardTitle>
            <CardDescription>Fill in your details to create an account</CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <form onSubmit={handleRegister} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="fullName"
                    placeholder="John Doe"
                    className="pl-12 h-12 rounded-xl border-gray-200 focus:ring-brand-primary"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="name@example.com"
                    className="pl-12 h-12 rounded-xl border-gray-200 focus:ring-brand-primary"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    className="pl-12 h-12 rounded-xl border-gray-200 focus:ring-brand-primary"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Account Type</Label>
                <div className="grid grid-cols-3 gap-2">
                  {(['student', 'lecturer', 'admin'] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
                      className={cn(
                        "py-2 px-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border",
                        role === r 
                          ? "bg-brand-primary text-white border-brand-primary shadow-lg shadow-brand-primary/20" 
                          : "bg-white text-gray-500 border-gray-100 hover:border-brand-primary/30"
                      )}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <Button type="submit" className="w-full bg-brand-text hover:bg-brand-primary text-white h-12 rounded-xl font-bold transition-all" disabled={loading}>
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Create Account'}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="bg-gray-50/50 border-t border-gray-100 p-6 flex flex-col space-y-4">
            <div className="text-sm text-center text-gray-500">
              Already have an account? <Link to="/login" className="text-brand-primary font-bold hover:underline">Sign In</Link>
            </div>
          </CardFooter>
        </Card>

        <div className="text-center">
          <Link to="/" className="text-sm font-bold text-gray-400 hover:text-brand-text transition-colors uppercase tracking-widest">
            &larr; Back to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}

// Helper function for class names
function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}
