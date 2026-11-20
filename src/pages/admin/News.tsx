import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  Eye, 
  Calendar, 
  Tag,
  Image as ImageIcon,
  MoreVertical,
  Loader2
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { supabaseService } from '@/services/supabaseService';
import { NewsPost } from '@/types';
import { useAuth } from '@/hooks/useAuth';

export default function AdminNews() {
  const { profile } = useAuth();
  const [news, setNews] = useState<NewsPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [postToDelete, setPostToDelete] = useState<string | null>(null);
  const [selectedPost, setSelectedPost] = useState<NewsPost | null>(null);
  const [newPost, setNewPost] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: 'Academic',
    image_url: '',
  });
  const [editPost, setEditPost] = useState({
    id: '',
    title: '',
    excerpt: '',
    content: '',
    category: 'Academic',
    image_url: '',
  });

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      setLoading(true);
      const data = await supabaseService.getNews();
      setNews(data);
    } catch (error) {
      console.error('Error fetching news:', error);
      toast.error('Failed to load news posts');
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const post = await supabaseService.createNewsPost({
        ...newPost,
        author_id: profile?.id || 'admin',
      });
      
      setNews([post as NewsPost, ...news]);
      setIsAddDialogOpen(false);
      setNewPost({ title: '', excerpt: '', content: '', category: 'Academic', image_url: '' });
      toast.success('News post created successfully');
    } catch (error: any) {
      console.error('Error creating post:', error);
      const message = error.message || 'Failed to create news post';
      toast.error(message);
    }
  };

  const handleEditClick = (post: NewsPost) => {
    setEditPost({
      id: post.id,
      title: post.title,
      excerpt: post.excerpt || '',
      content: post.content,
      category: post.category,
      image_url: post.image_url,
    });
    setIsEditDialogOpen(true);
  };

  const handleUpdatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const updated = await supabaseService.updateNewsPost(editPost.id, {
        title: editPost.title,
        excerpt: editPost.excerpt,
        content: editPost.content,
        category: editPost.category,
        image_url: editPost.image_url
      });
      setNews(news.map(n => n.id === editPost.id ? updated as NewsPost : n));
      setIsEditDialogOpen(false);
      toast.success('News post updated successfully');
    } catch (error) {
      console.error('Error updating post:', error);
      toast.error('Failed to update news post');
    }
  };

  const handleViewClick = (post: NewsPost) => {
    setSelectedPost(post);
    setIsViewDialogOpen(true);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'add' | 'edit') => {
    const file = e.target.files?.[0];
    if (file) {
      // Check file size (limit to 1MB for base64/localStorage safety)
      if (file.size > 1024 * 1024) {
        toast.error('Image is too large. Please select an image smaller than 1MB.');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        if (type === 'add') {
          setNewPost({ ...newPost, image_url: base64String });
        } else {
          setEditPost({ ...editPost, image_url: base64String });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDeleteClick = (id: string) => {
    setPostToDelete(id);
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!postToDelete) return;
    try {
      await supabaseService.deleteNewsPost(postToDelete);
      setNews(news.filter(n => n.id !== postToDelete));
      toast.success('Post deleted successfully');
      setIsDeleteDialogOpen(false);
      setPostToDelete(null);
    } catch (error) {
      console.error('Error deleting post:', error);
      toast.error('Failed to delete post');
    }
  };

  const filteredNews = news.filter(n => 
    n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    n.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-brand-text">News & Events Management</h1>
          <p className="text-brand-text/60">Manage the school's blog, announcements, and upcoming events.</p>
        </div>
        
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger
            render={
              <Button className="bg-brand-primary hover:bg-brand-secondary text-white rounded-xl h-12 px-6">
                <Plus className="mr-2 h-5 w-5" /> Create New Post
              </Button>
            }
          />
          <DialogContent className="sm:max-w-[600px] rounded-3xl">
            <form onSubmit={handleCreatePost}>
              <DialogHeader>
                <DialogTitle>Create News Post</DialogTitle>
                <DialogDescription>
                  Fill in the details below to publish a new post to the school portal.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-6 py-6">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input 
                    id="title" 
                    placeholder="Enter post title" 
                    value={newPost.title}
                    onChange={e => setNewPost({...newPost, title: e.target.value})}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <select 
                      id="category"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      value={newPost.category}
                      onChange={e => setNewPost({...newPost, category: e.target.value})}
                    >
                      <option>Academic</option>
                      <option>Admissions</option>
                      <option>Events</option>
                      <option>Development</option>
                      <option>Announcement</option>
                      <option>Sports</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="image">Image</Label>
                    <div className="flex gap-2">
                      <Input 
                        id="image" 
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={e => handleImageUpload(e, 'add')}
                      />
                      <Button 
                        type="button" 
                        variant="outline" 
                        className="w-full h-10 rounded-md border-dashed"
                        onClick={() => document.getElementById('image')?.click()}
                      >
                        <ImageIcon className="mr-2 h-4 w-4" />
                        {newPost.image_url ? 'Change Image' : 'Upload Image'}
                      </Button>
                    </div>
                    {newPost.image_url && (
                      <div className="mt-2 relative w-full h-20 rounded-lg overflow-hidden border">
                        <img src={newPost.image_url} alt="Preview" className="w-full h-full object-cover" />
                      </div>
                    )}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="excerpt">Excerpt</Label>
                  <Input 
                    id="excerpt" 
                    placeholder="Brief summary of the post" 
                    value={newPost.excerpt}
                    onChange={e => setNewPost({...newPost, excerpt: e.target.value})}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="content">Content</Label>
                  <Textarea 
                    id="content" 
                    placeholder="Write your post content here..." 
                    className="min-h-[200px]"
                    value={newPost.content}
                    onChange={e => setNewPost({...newPost, content: e.target.value})}
                    required
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>Cancel</Button>
                <Button type="submit" className="bg-brand-primary text-white">Publish Post</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Edit Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="sm:max-w-[600px] rounded-3xl">
            <form onSubmit={handleUpdatePost}>
              <DialogHeader>
                <DialogTitle>Edit News Post</DialogTitle>
                <DialogDescription>
                  Modify the details of the news post.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-6 py-6">
                <div className="space-y-2">
                  <Label htmlFor="edit-title">Title</Label>
                  <Input 
                    id="edit-title" 
                    placeholder="Enter post title" 
                    value={editPost.title}
                    onChange={e => setEditPost({...editPost, title: e.target.value})}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="edit-category">Category</Label>
                    <select 
                      id="edit-category"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      value={editPost.category}
                      onChange={e => setEditPost({...editPost, category: e.target.value})}
                    >
                      <option>Academic</option>
                      <option>Admissions</option>
                      <option>Events</option>
                      <option>Development</option>
                      <option>Announcement</option>
                      <option>Sports</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-image">Image</Label>
                    <div className="flex gap-2">
                      <Input 
                        id="edit-image" 
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={e => handleImageUpload(e, 'edit')}
                      />
                      <Button 
                        type="button" 
                        variant="outline" 
                        className="w-full h-10 rounded-md border-dashed"
                        onClick={() => document.getElementById('edit-image')?.click()}
                      >
                        <ImageIcon className="mr-2 h-4 w-4" />
                        {editPost.image_url ? 'Change Image' : 'Upload Image'}
                      </Button>
                    </div>
                    {editPost.image_url && (
                      <div className="mt-2 relative w-full h-20 rounded-lg overflow-hidden border">
                        <img src={editPost.image_url} alt="Preview" className="w-full h-full object-cover" />
                      </div>
                    )}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-excerpt">Excerpt</Label>
                  <Input 
                    id="edit-excerpt" 
                    placeholder="Brief summary of the post" 
                    value={editPost.excerpt}
                    onChange={e => setEditPost({...editPost, excerpt: e.target.value})}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-content">Content</Label>
                  <Textarea 
                    id="edit-content" 
                    placeholder="Write your post content here..." 
                    className="min-h-[200px]"
                    value={editPost.content}
                    onChange={e => setEditPost({...editPost, content: e.target.value})}
                    required
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
                <Button type="submit" className="bg-brand-primary text-white">Update Post</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* View Dialog */}
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto rounded-3xl p-0">
            {selectedPost && (
              <div className="pb-12">
                <div className="relative h-64 md:h-96 w-full">
                  <img 
                    src={selectedPost.image_url || 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=800&auto=format&fit=crop'} 
                    alt={selectedPost.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-stone-950/60" />
                  <div className="absolute bottom-8 left-8 right-8">
                    <Badge className="bg-brand-primary text-white border-none mb-4">
                      {selectedPost.category}
                    </Badge>
                    <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                      {selectedPost.title}
                    </h2>
                  </div>
                </div>
                <div className="px-8 pt-8">
                  <div className="flex items-center space-x-6 text-sm text-gray-500 mb-8 pb-8 border-b border-gray-100">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2 text-brand-primary" />
                      {new Date(selectedPost.created_at).toLocaleDateString(undefined, { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </div>
                    <div className="flex items-center">
                      <Tag className="h-4 w-4 mr-2 text-brand-primary" />
                      {selectedPost.category}
                    </div>
                  </div>
                  <div className="prose prose-brand max-w-none">
                    <p className="text-xl font-medium text-brand-text/80 mb-6 leading-relaxed italic">
                      {selectedPost.excerpt}
                    </p>
                    <div className="text-brand-text/70 leading-relaxed whitespace-pre-wrap text-lg">
                      {selectedPost.content}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-none shadow-sm overflow-hidden rounded-3xl">
        <CardContent className="p-0">
          <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input 
                placeholder="Search posts..." 
                className="pl-10 h-11 bg-gray-50 border-none rounded-xl"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {loading ? (
            <div className="p-12 flex flex-col items-center justify-center text-gray-400">
              <Loader2 className="h-8 w-8 animate-spin mb-4" />
              <p>Loading news posts...</p>
            </div>
          ) : filteredNews.length === 0 ? (
            <div className="p-12 text-center text-gray-400">
              <ImageIcon className="h-12 w-12 mx-auto mb-4 opacity-20" />
              <p>No news posts found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
              <TableHeader className="bg-gray-50/50">
                <TableRow>
                  <TableHead className="font-bold">Title</TableHead>
                  <TableHead className="font-bold">Category</TableHead>
                  <TableHead className="font-bold">Date</TableHead>
                  <TableHead className="font-bold">Status</TableHead>
                  <TableHead className="text-right font-bold">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredNews.map((post, i) => (
                  <motion.tr
                    key={post.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="hover:bg-gray-50/50 transition-colors"
                  >
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden shrink-0">
                          <img 
                            src={post.image_url || 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=400&auto=format&fit=crop'} 
                            alt="" 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <p className="font-bold text-brand-text line-clamp-1 max-w-[300px]">{post.title}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="bg-brand-primary/10 text-brand-primary border-none">
                        {post.category}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center text-xs text-gray-500">
                        <Calendar className="h-3 w-3 mr-1" />
                        {new Date(post.created_at).toLocaleDateString()}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none">
                        Published
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="rounded-full hover:bg-brand-primary/10 hover:text-brand-primary"
                          onClick={() => handleViewClick(post)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="rounded-full hover:bg-brand-primary/10 hover:text-brand-primary"
                          onClick={() => handleEditClick(post)}
                        >
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="rounded-full hover:bg-red-50 hover:text-red-600"
                          onClick={() => handleDeleteClick(post.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </div>
          )}
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent className="sm:max-w-[400px] rounded-3xl">
          <DialogHeader>
            <DialogTitle>Confirm Deletion</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this news post? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)} className="rounded-xl">
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleConfirmDelete} className="rounded-xl">
              Delete Post
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
