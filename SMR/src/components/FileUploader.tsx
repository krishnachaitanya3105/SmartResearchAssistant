import React, { useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { 
  Upload, 
  File, 
  FileText, 
  Image, 
  X, 
  CheckCircle,
  AlertCircle,
  Clock,
  Loader2
} from 'lucide-react';

interface FileUploaderProps {
  onFileUpload: (files: File[]) => void;
  uploadedFiles: File[];
  onRemoveFile: (index: number) => void;
  isUploading?: boolean;
}

interface FileUploadStatus {
  file: File;
  status: 'uploading' | 'completed' | 'error';
  progress: number;
}

export function FileUploader({ onFileUpload, uploadedFiles, onRemoveFile, isUploading = false }: FileUploaderProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadStatuses, setUploadStatuses] = useState<FileUploadStatus[]>([]);

  const supportedFormats = ['PDF', 'DOCX', 'TXT', 'MD'];
  const maxFileSize = 10 * 1024 * 1024; // 10MB

  const getFileIcon = (fileName: string) => {
    const extension = fileName.split('.').pop()?.toLowerCase();
    switch (extension) {
      case 'pdf':
        return <FileText className="h-4 w-4 text-red-500" />;
      case 'docx':
      case 'doc':
        return <FileText className="h-4 w-4 text-blue-500" />;
      case 'txt':
      case 'md':
        return <File className="h-4 w-4 text-gray-500" />;
      case 'jpg':
      case 'jpeg':
      case 'png':
        return <Image className="h-4 w-4 text-green-500" />;
      default:
        return <File className="h-4 w-4 text-gray-500" />;
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const validateFile = (file: File) => {
    const extension = file.name.split('.').pop()?.toLowerCase();
    const supportedExtensions = ['pdf', 'docx', 'doc', 'txt', 'md'];
    
    if (!supportedExtensions.includes(extension || '')) {
      return 'Unsupported file format';
    }
    
    if (file.size > maxFileSize) {
      return 'File size exceeds 10MB limit';
    }
    
    return null;
  };

  const simulateUpload = (file: File): Promise<void> => {
    return new Promise((resolve) => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 30;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          resolve();
        }
        
        setUploadStatuses(prev => prev.map(status => 
          status.file === file 
            ? { ...status, progress, status: progress === 100 ? 'completed' : 'uploading' }
            : status
        ));
      }, 200);
    });
  };

  const handleFiles = async (files: FileList | File[]) => {
    const fileArray = Array.from(files);
    const validFiles: File[] = [];
    
    // Validate files
    for (const file of fileArray) {
      const error = validateFile(file);
      if (!error) {
        validFiles.push(file);
      }
    }

    if (validFiles.length > 0) {
      onFileUpload(validFiles);
    }
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFiles(files);
    }
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files);
    }
    e.target.value = ''; // Reset input
  };

  return (
    <div className="space-y-4">
      {/* Upload Zone */}
      <motion.div
        animate={isDragOver ? { scale: 1.02 } : { scale: 1 }}
        transition={{ duration: 0.2 }}
      >
        <Card
          className={`transition-all duration-200 ${
            isDragOver 
              ? 'border-primary bg-primary/5 border-dashed' 
              : 'border-dashed border-muted-foreground/25 hover:border-muted-foreground/50'
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <CardContent className="p-8 text-center">
            <div className="space-y-4">
              <motion.div 
                className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center"
                animate={isUploading ? { rotate: 360 } : { rotate: 0 }}
                transition={isUploading ? { duration: 2, repeat: Infinity, ease: "linear" } : {}}
              >
                {isUploading ? (
                  <Loader2 className="h-6 w-6 text-primary animate-spin" />
                ) : (
                  <Upload className="h-6 w-6 text-primary" />
                )}
              </motion.div>
              
              <div>
                <h3 className="mb-2">Upload Research Documents</h3>
                <p className="text-muted-foreground mb-4">
                  {isUploading 
                    ? 'Uploading files...'
                    : 'Drag and drop files here, or click to browse'
                  }
                </p>
                
                <input
                  type="file"
                  multiple
                  accept=".pdf,.docx,.doc,.txt,.md"
                  onChange={handleFileSelect}
                  className="hidden"
                  id="file-upload"
                  disabled={isUploading}
                />
                
                <Button asChild variant="outline" disabled={isUploading}>
                  <label htmlFor="file-upload" className="cursor-pointer">
                    {isUploading ? 'Uploading...' : 'Browse Files'}
                  </label>
                </Button>
              </div>
              
              <div className="flex flex-wrap justify-center gap-2">
                {supportedFormats.map((format, index) => (
                  <motion.div
                    key={format}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Badge variant="secondary" className="text-xs">
                      {format}
                    </Badge>
                  </motion.div>
                ))}
              </div>
              
              <p className="text-sm text-muted-foreground">
                Maximum file size: 10MB
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Upload Progress */}
      {uploadStatuses.length > 0 && (
        <Card>
          <CardContent className="p-4">
            <h4 className="mb-3">Uploading Files</h4>
            <div className="space-y-3">
              {uploadStatuses.map((status, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    {getFileIcon(status.file.name)}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm truncate">{status.file.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {formatFileSize(status.file.size)}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {status.status === 'uploading' && (
                      <>
                        <Progress value={status.progress} className="w-16" />
                        <Clock className="h-4 w-4 text-muted-foreground" />
                      </>
                    )}
                    {status.status === 'completed' && (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    )}
                    {status.status === 'error' && (
                      <AlertCircle className="h-4 w-4 text-red-500" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Uploaded Files */}
      <AnimatePresence>
        {uploadedFiles.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4>Uploaded Files ({uploadedFiles.length})</h4>
                  <Badge variant="secondary">Ready for analysis</Badge>
                </div>
                
                <div className="space-y-2">
                  <AnimatePresence>
                    {uploadedFiles.map((file, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ duration: 0.2, delay: index * 0.05 }}
                        className="flex items-center justify-between p-2 bg-muted/30 rounded-md"
                      >
                        <div className="flex items-center gap-2">
                          {getFileIcon(file.name)}
                          <div>
                            <p className="text-sm">{file.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {formatFileSize(file.size)}
                            </p>
                          </div>
                        </div>
                        
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onRemoveFile(index)}
                            disabled={isUploading}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </motion.div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}