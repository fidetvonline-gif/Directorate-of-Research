import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { User, Mail, Phone, MapPin, Calendar, BookOpen, ShieldCheck, Camera, Save } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '@/hooks/useAuth';
import { supabaseService } from '@/services/supabaseService';
import { toast } from 'sonner';

export default function LecturerProfile() {
  const { profile, user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(profile?.avatar_url || null);
  const [formData, setFormData] = useState({
    full_name: profile?.full_name || '',
    email: profile?.email || '',
    phone: '',
    office: '',
    bio: '',
    department: ''
  });

  useEffect(() => {
    if (profile) {
      setFormData(prev => ({
        ...prev,
        full_name: profile.full_name || '',
        email: profile.email || '',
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

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setLoading(true);
    try {
      await supabaseService.updateProfile(user.id, {
        full_name: formData.full_name,
        avatar_url: avatarUrl
      });
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-brand-text">Lecturer Profile</h1>
          <p className="text-brand-text/60">Manage your professional profile and contact information.</p>
        </div>
        <Button 
          onClick={handleSave} 
          disabled={loading}
          className="bg-brand-primary hover:bg-brand-secondary text-white rounded-xl h-12 px-6 flex items-center gap-2"
        >
          {loading ? 'Saving...' : <><Save className="h-5 w-5" /> Save Changes</>}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column */}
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
                  <label htmlFor="lecturer-avatar-upload" className="absolute bottom-0 right-0 bg-brand-secondary text-white p-2 rounded-xl shadow-lg hover:scale-110 transition-transform cursor-pointer">
                    <Camera className="h-4 w-4" />
                    <input 
                      id="lecturer-avatar-upload" 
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
              <h3 className="text-2xl font-bold text-brand-text">{formData.full_name || 'Lecturer Name'}</h3>
              <p className="text-brand-primary font-medium text-sm mb-6">Senior Lecturer</p>
              
              <div className="flex justify-center gap-4">
                <div className="text-center">
                  <p className="text-xl font-bold text-brand-text">12</p>
                  <p className="text-[10px] text-gray-400 uppercase font-bold">Courses</p>
                </div>
                <div className="w-px h-8 bg-gray-100" />
                <div className="text-center">
                  <p className="text-xl font-bold text-brand-text">450</p>
                  <p className="text-[10px] text-gray-400 uppercase font-bold">Students</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm rounded-[2.5rem] p-6">
            <h4 className="font-bold text-brand-text mb-4 flex items-center">
              <ShieldCheck className="mr-2 h-5 w-5 text-brand-primary" />
              Verification Status
            </h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-2xl">
                <span className="text-sm text-green-700 font-medium">Staff ID</span>
                <span className="text-xs bg-green-500 text-white px-2 py-1 rounded-lg">Verified</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-2xl">
                <span className="text-sm text-blue-700 font-medium">Department</span>
                <span className="text-xs bg-blue-500 text-white px-2 py-1 rounded-lg">Assigned</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-8">
          <Card className="border-none shadow-sm rounded-[2.5rem] p-8">
            <form onSubmit={handleSave} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                  <Input 
                    id="phone" 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="+234 000 000 0000" 
                    className="h-12 bg-gray-50 border-none rounded-xl" 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="office">Office Location</Label>
                  <Input 
                    id="office" 
                    value={formData.office}
                    onChange={(e) => setFormData({...formData, office: e.target.value})}
                    placeholder="e.g. Faculty of Science, Room 12" 
                    className="h-12 bg-gray-50 border-none rounded-xl" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Professional Bio</Label>
                <Textarea 
                  id="bio" 
                  value={formData.bio}
                  onChange={(e) => setFormData({...formData, bio: e.target.value})}
                  placeholder="Tell us about your academic background and research interests..." 
                  className="min-h-[150px] bg-gray-50 border-none rounded-2xl resize-none" 
                />
              </div>

              <div className="pt-4">
                <h4 className="text-lg font-bold mb-6 flex items-center">
                  <BookOpen className="mr-2 h-5 w-5 text-brand-primary" />
                  Academic Information
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Staff ID</Label>
                    <Input value="UKN/LEC/2024/042" disabled className="h-12 bg-gray-100 border-none rounded-xl cursor-not-allowed" />
                  </div>
                  <div className="space-y-2">
                    <Label>Department</Label>
                    <Input value="Computer Science" disabled className="h-12 bg-gray-100 border-none rounded-xl cursor-not-allowed" />
                  </div>
                </div>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}
