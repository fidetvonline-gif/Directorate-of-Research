import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { GraduationCap, Lock, Mail, User, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

import { resolveAssetUrl } from '@/lib/utils';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const isPlaceholder = !import.meta.env.VITE_SUPABASE_URL || import.meta.env.VITE_SUPABASE_URL.includes('placeholder');

    if (isPlaceholder) {
      toast.info('Supabase not configured. Logging in with demo account.');
      // Determine role from email or just default to student
      const role = email.includes('admin') ? 'admin' : email.includes('lecturer') ? 'lecturer' : 'student';
      handleDemoLogin(role);
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      toast.success('Login successful!');
      
      // Fetch profile to determine where to redirect
      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', data.user.id)
        .single();

      if (profile) {
        navigate(`/${profile.role}`);
      } else {
        navigate('/');
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to login');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = (role: 'admin' | 'student' | 'lecturer') => {
    const demoData = {
      user: { id: `demo-${role}`, email: `demo-${role}@fedpolyukana.edu.ng` },
      profile: { 
        id: `demo-${role}`, 
        role, 
        full_name: `Demo ${role.charAt(0).toUpperCase() + role.slice(1)}`,
        matric_number: role === 'student' ? 'UK/2024/001' : undefined
      }
    };
    sessionStorage.setItem('demo_user', JSON.stringify(demoData));
    window.location.href = `/${role}`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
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
          <h2 className="text-3xl font-display text-brand-text">Portal Login</h2>
          <p className="mt-2 text-sm text-brand-text/60">
            Access your academic and administrative services
          </p>
        </div>

        <Card className="border-gray-200 shadow-2xl rounded-[2rem] overflow-hidden">
          <CardHeader className="bg-gray-50/50 border-b border-gray-100 p-8">
            <CardTitle className="text-xl font-display">Welcome Back</CardTitle>
            <CardDescription>Enter your credentials to access the portal</CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address / Matric Number</Label>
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
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <a href="#" className="text-xs text-brand-primary font-bold hover:underline">Forgot password?</a>
                </div>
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
              <Button type="submit" className="w-full bg-brand-text hover:bg-brand-primary text-white h-12 rounded-xl font-bold transition-all" disabled={loading}>
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Sign In'}
              </Button>
            </form>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-gray-100"></span>
              </div>
              <div className="relative flex justify-center text-xs uppercase tracking-widest font-bold">
                <span className="bg-white px-4 text-gray-400">Demo Access</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <Button 
                variant="outline" 
                onClick={() => handleDemoLogin('admin')}
                className="rounded-xl h-10 text-[10px] font-bold uppercase tracking-widest border-gray-100 hover:bg-brand-primary hover:text-white hover:border-brand-primary transition-all"
              >
                Admin
              </Button>
              <Button 
                variant="outline" 
                onClick={() => handleDemoLogin('lecturer')}
                className="rounded-xl h-10 text-[10px] font-bold uppercase tracking-widest border-gray-100 hover:bg-brand-primary hover:text-white hover:border-brand-primary transition-all"
              >
                Lecturer
              </Button>
              <Button 
                variant="outline" 
                onClick={() => handleDemoLogin('student')}
                className="rounded-xl h-10 text-[10px] font-bold uppercase tracking-widest border-gray-100 hover:bg-brand-primary hover:text-white hover:border-brand-primary transition-all"
              >
                Student
              </Button>
            </div>
          </CardContent>
          <CardFooter className="bg-gray-50/50 border-t border-gray-100 p-6 flex flex-col space-y-4">
            <div className="text-sm text-center text-gray-500">
              Don't have an account? <Link to="/register" className="text-brand-primary font-bold hover:underline">Create Account</Link>
            </div>
            <div className="text-xs text-center text-gray-400">
              Applying for admission? <Link to="/admissions" className="text-brand-primary font-bold hover:underline">Apply Here</Link>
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
