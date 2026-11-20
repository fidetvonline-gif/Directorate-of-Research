import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface DocumentViewerProps {
  url: string;
  title: string;
  isOpen: boolean;
  onClose: () => void;
}

export const DocumentViewer: React.FC<DocumentViewerProps> = ({ url, title, isOpen, onClose }) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl h-[90vh] p-0 rounded-3xl overflow-hidden flex flex-col">
        <DialogHeader className="p-4 border-b">
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <div className="flex-1 w-full h-full p-4 overflow-hidden">
          <iframe 
            src={url} 
            className="w-full h-full rounded-2xl"
            title={title}
          />
          <div className="mt-4 p-4 bg-gray-100 rounded-xl text-sm">
            If the document does not load, <a href={url} target="_blank" rel="noopener noreferrer" className="text-brand-primary font-bold underline">open it in a new tab</a>.
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
