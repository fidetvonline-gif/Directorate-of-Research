import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Plus, Search, Edit2, Trash2, Eye, Calendar, Tag, Image as ImageIcon, Loader2
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { supabaseService } from '@/services/supabaseService';
import { Publication } from '@/types';

export default function AdminPublications() {
  const [publications, setPublications] = useState<Publication[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newPub, setNewPub] = useState<Omit<Publication, 'id' | 'publishedDate'>>({
    title: '',
    authors: [],
    department: '',
    year: new Date().getFullYear(),
    publisher: '',
    abstract: '',
    keywords: [],
    researchArea: '',
    type: 'Journal Article',
    url: '',
    coverImage: '',
    dateAdded: new Date().toISOString()
  });

  useEffect(() => {
    fetchPublications();
  }, []);

  const fetchPublications = async () => {
    try {
      setLoading(true);
      const data = await supabaseService.getPublications();
      setPublications(data);
    } catch (error) {
      toast.error('Failed to load publications');
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePub = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const pub = await supabaseService.createPublication(newPub);
      setPublications([pub as Publication, ...publications]);
      setIsAddDialogOpen(false);
      toast.success('Publication created successfully');
    } catch (error) {
      toast.error('Failed to create publication');
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-brand-text">Publications Management</h1>
        <p className="text-brand-text/60">Manage research publications.</p>
      </div>

      <Button onClick={() => setIsAddDialogOpen(true)} className="bg-brand-primary hover:bg-brand-secondary text-white rounded-xl h-12 px-6">
        <Plus className="mr-2 h-5 w-5" /> Add New Publication
      </Button>

      <Card className="border-none shadow-sm overflow-hidden rounded-3xl">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-gray-50/50">
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Year</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {publications.map(pub => (
                <TableRow key={pub.id}>
                  <TableCell className="font-bold">{pub.title}</TableCell>
                  <TableCell>{pub.type}</TableCell>
                  <TableCell>{pub.year}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon"><Edit2 className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4" /></Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      {/* Simplified Add Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="max-w-[600px] rounded-3xl">
          <form onSubmit={handleCreatePub}>
            <DialogHeader>
              <DialogTitle>Add Publication</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
                <Input placeholder="Title" value={newPub.title} onChange={e => setNewPub({...newPub, title: e.target.value})} required />
                <Input placeholder="Authors (comma separated)" value={newPub.authors.join(', ')} onChange={e => setNewPub({...newPub, authors: e.target.value.split(', ')})} required />
                <Input placeholder="Publisher" value={newPub.publisher} onChange={e => setNewPub({...newPub, publisher: e.target.value})} required />
                <Textarea placeholder="Abstract" value={newPub.abstract} onChange={e => setNewPub({...newPub, abstract: e.target.value})} required />
            </div>
            <DialogFooter>
              <Button type="submit">Save</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
