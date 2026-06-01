export type Resource = {
  id: string;
  title: string;
  subject: string;
  description: string;
  fileType: 'pdf' | 'note' | 'link' | 'file';
  fileUrl: string;
  uploadedBy: {
    id: string;
    name: string;
  };
  uploadDate: string;
};
