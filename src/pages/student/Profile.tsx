import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { User, Mail, Phone, MapPin, Calendar, GraduationCap, ShieldCheck, Camera } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/hooks/useAuth';
import { supabaseService } from '@/services/supabaseService';
import { Department } from '@/types';
import { toast } from 'sonner';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function StudentProfile() {
  const { profile, user } = useAuth();
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(profile?.avatar_url || null);
  const [formData, setFormData] = useState({
    full_name: profile?.full_name || '',
    email: profile?.email || '',
    department_id: profile?.department_id || '',
    phone: '',
    address: ''
  });

  useEffect(() => {
    const fetchDepts = async () => {
      try {
        const data = await supabaseService.getDepartments();
        setDepartments(data);
      } catch (error) {
        console.error('Error fetching departments:', error);
      }
    };
    fetchDepts();
  }, []);

  useEffect(() => {
    if (profile) {
      setFormData(prev => ({
        ...prev,
        full_name: profile.full_name || '',
        email: profile.email || '',
        department_id: profile.department_id || ''
      }));
      setAvatarUrl(profile.avatar_url || null);
    }
  }, [profile]);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    if (!user) return;
    setLoading(true);
    try {
      await supabaseService.updateProfile(user.id, {
        full_name: formData.full_name,
        department_id: formData.department_id,
        avatar_url: avatarUrl
      });
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const selectedDept = departments.find(d => d.id === formData.department_id);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-brand-text">My Profile</h1>
          <p className="text-brand-text/60">Manage your personal information and academic records.</p>
        </div>
        <Button 
          onClick={handleSave} 
          disabled={loading}
          className="bg-brand-primary hover:bg-brand-secondary text-white rounded-xl"
        >
          {loading ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column - Profile Card */}
        <div className="lg:col-span-4 space-y-8">
          <Card className="border-none shadow-sm overflow-hidden rounded-[2.5rem]">
            <div className="h-32 bg-brand-primary relative">
              <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
                <div className="relative group">
                  <div className="w-24 h-24 rounded-3xl bg-white p-1 shadow-xl">
                    <div className="w-full h-full rounded-2xl bg-gray-100 flex items-center justify-center overflow-hidden">
                      {avatarUrl ? (
                        <img src={avatarUrl} alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      ) : (
                        <User className="h-12 w-12 text-gray-300" />
                      )}
                    </div>
                  </div>
                  <label htmlFor="avatar-upload" className="absolute bottom-0 right-0 bg-brand-secondary text-white p-2 rounded-xl shadow-lg hover:scale-110 transition-transform cursor-pointer">
                    <Camera className="h-4 w-4" />
                    <input 
                      id="avatar-upload" 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      onChange={handleAvatarChange}
                    />
                  </label>
                </div>
              </div>
            </div>
            <CardContent className="pt-16 pb-8 text-center">
              <h3 className="text-2xl font-bold text-brand-text">{profile?.full_name || 'Student Name'}</h3>
              <p className="text-brand-text/50 text-sm mb-6 uppercase tracking-widest">{profile?.role || 'Student'}</p>
              
              <div className="flex justify-center gap-4">
                <div className="text-center">
                  <p className="text-xl font-bold text-brand-primary">ND II</p>
                  <p className="text-[10px] text-gray-400 uppercase font-bold">Level</p>
                </div>
                <div className="w-px h-8 bg-gray-100" />
                <div className="text-center">
                  <p className="text-xl font-bold text-brand-secondary">3.85</p>
                  <p className="text-[10px] text-gray-400 uppercase font-bold">GPA</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm rounded-[2.5rem]">
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <ShieldCheck className="mr-2 h-5 w-5 text-brand-primary" />
                Account Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-2xl">
                <span className="text-sm text-green-700 font-medium">Registration</span>
                <span className="text-xs bg-green-500 text-white px-2 py-1 rounded-lg">Completed</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-2xl">
                <span className="text-sm text-green-700 font-medium">Fees Payment</span>
                <span className="text-xs bg-green-500 text-white px-2 py-1 rounded-lg">Verified</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Details Form */}
        <div className="lg:col-span-8">
          <Card className="border-none shadow-sm rounded-[2.5rem]">
            <CardHeader className="p-8 border-b border-gray-50">
              <CardTitle className="text-2xl">Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input 
                    id="fullName" 
                    value={formData.full_name} 
                    onChange={(e) => setFormData({...formData, full_name: e.target.value})}
                    className="h-12 bg-gray-50 border-none rounded-xl" 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    value={formData.email} 
                    disabled
                    className="h-12 bg-gray-100 border-none rounded-xl cursor-not-allowed" 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" placeholder="+234 000 000 0000" className="h-12 bg-gray-50 border-none rounded-xl" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dob">Date of Birth</Label>
                  <Input id="dob" type="date" className="h-12 bg-gray-50 border-none rounded-xl" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="address">Home Address</Label>
                  <Input id="address" placeholder="123 Campus Way, Ukana" className="h-12 bg-gray-50 border-none rounded-xl" />
                </div>
                
                <div className="md:col-span-2 pt-8">
                  <h4 className="text-lg font-bold mb-6 flex items-center">
                    <GraduationCap className="mr-2 h-5 w-5 text-brand-primary" />
                    Academic Details
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Matric Number</Label>
                      <Input value="FPU/ND/MC/2023/001" disabled className="h-12 bg-gray-100 border-none rounded-xl cursor-not-allowed" />
                    </div>
                    <div className="space-y-2">
                      <Label>Department</Label>
                      <Select 
                        value={formData.department_id} 
                        onValueChange={(value) => setFormData({...formData, department_id: value})}
                      >
                        <SelectTrigger className="h-12 bg-gray-50 border-none rounded-xl">
                          <SelectValue placeholder="Select Department" />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl">
                          {departments.map((dept) => (
                            <SelectItem key={dept.id} value={dept.id}>{dept.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>School / Faculty</Label>
                      <Input 
                        value={selectedDept?.school || 'N/A'} 
                        disabled 
                        className="h-12 bg-gray-100 border-none rounded-xl cursor-not-allowed" 
                      />
                    </div>
                  </div>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
