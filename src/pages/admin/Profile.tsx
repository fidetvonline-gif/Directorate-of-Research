import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Mail, Phone, Shield, Camera, Save, MapPin, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { useAuth } from '@/hooks/useAuth';

export default function AdminProfile() {
  const { profile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(profile?.avatar_url || null);
  const [formData, setFormData] = useState({
    full_name: profile?.full_name || 'Fidelis sibe',
    email: profile?.email || 'admin@ukana.edu.ng',
    phone: '+234 801 234 5678',
    office: 'Admin Block, Room 204',
    bio: 'Senior Administrator with over 10 years of experience in higher education management. Responsible for overseeing academic operations and student records.',
    joinedDate: 'January 2022'
  });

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

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsEditing(false);
    toast.success('Profile updated successfully');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-brand-text tracking-tight">Admin Profile</h2>
          <p className="text-gray-500 mt-1">Manage your personal information and account settings.</p>
        </div>
        <Button 
          variant={isEditing ? "outline" : "default"}
          onClick={() => setIsEditing(!isEditing)}
          className={isEditing ? "rounded-xl" : "bg-brand-primary hover:bg-brand-primary/90 text-white rounded-xl px-6"}
        >
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-6">
          <Card className="border-none shadow-sm rounded-3xl overflow-hidden">
            <CardContent className="p-0">
              <div className="h-32 bg-brand-primary relative">
                <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
                  <div className="relative group">
                    <div className="h-24 w-24 rounded-full border-4 border-white bg-gray-100 flex items-center justify-center text-brand-primary text-3xl font-bold overflow-hidden shadow-lg">
                      {avatarUrl ? (
                        <img src={avatarUrl} alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      ) : (
                        formData.full_name.charAt(0)
                      )}
                    </div>
                    <label htmlFor="admin-avatar-upload" className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-md text-gray-500 hover:text-brand-primary transition-colors cursor-pointer">
                      <Camera className="h-4 w-4" />
                      <input 
                        id="admin-avatar-upload" 
                        type="file" 
                        accept="image/*" 
                        className="hidden" 
                        onChange={handleAvatarChange}
                      />
                    </label>
                  </div>
                </div>
              </div>
              <div className="pt-16 pb-8 px-6 text-center">
                <h3 className="text-xl font-bold text-brand-text">{formData.full_name}</h3>
                <p className="text-brand-primary font-medium text-sm">System Administrator</p>
                
                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-3 text-sm text-gray-500 justify-center">
                    <Shield className="h-4 w-4" />
                    <span>Super Admin Access</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-500 justify-center">
                    <Calendar className="h-4 w-4" />
                    <span>Joined {formData.joinedDate}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm rounded-3xl p-6 space-y-4">
            <h4 className="font-bold text-brand-text">Account Status</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500">Email Verified</span>
                <Badge className="bg-green-100 text-green-700 border-none">Yes</Badge>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500">2FA Enabled</span>
                <Badge className="bg-yellow-100 text-yellow-700 border-none">Optional</Badge>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500">Last Login</span>
                <span className="font-medium">2 hours ago</span>
              </div>
            </div>
          </Card>
        </div>

        <div className="md:col-span-2">
          <Card className="border-none shadow-sm rounded-3xl p-8">
            <form onSubmit={handleSave} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="full_name">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input 
                      id="full_name" 
                      disabled={!isEditing}
                      value={formData.full_name}
                      onChange={(e) => setFormData({...formData, full_name: e.target.value})}
                      className="pl-10 rounded-xl h-12 bg-gray-50 border-none disabled:opacity-100"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input 
                      id="email" 
                      type="email"
                      disabled={!isEditing}
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="pl-10 rounded-xl h-12 bg-gray-50 border-none disabled:opacity-100"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input 
                      id="phone" 
                      disabled={!isEditing}
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="pl-10 rounded-xl h-12 bg-gray-50 border-none disabled:opacity-100"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="office">Office Location</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input 
                      id="office" 
                      disabled={!isEditing}
                      value={formData.office}
                      onChange={(e) => setFormData({...formData, office: e.target.value})}
                      className="pl-10 rounded-xl h-12 bg-gray-50 border-none disabled:opacity-100"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Professional Bio</Label>
                <Textarea 
                  id="bio" 
                  disabled={!isEditing}
                  value={formData.bio}
                  onChange={(e) => setFormData({...formData, bio: e.target.value})}
                  className="rounded-xl min-h-[120px] bg-gray-50 border-none disabled:opacity-100 resize-none"
                />
              </div>

              {isEditing && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="pt-4"
                >
                  <Button type="submit" className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white rounded-xl h-12 flex items-center justify-center gap-2">
                    <Save className="h-5 w-5" />
                    Save Changes
                  </Button>
                </motion.div>
              )}
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}
