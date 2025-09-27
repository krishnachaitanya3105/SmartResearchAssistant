import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  Upload, 
  FileText, 
  File, 
  X, 
  CheckCircle, 
  AlertCircle, 
  Eye,
  Download,
  RotateCcw
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  status: 'uploading' | 'processing' | 'completed' | 'error';
  progress: number;
  content?: string;
  analysis?: {
    wordCount: number;
    pageCount: number;
    keyTopics: string[];
    extractedCitations: number;
    readabilityScore: number;
  };
  error?: string;
}

interface EnhancedFileUploaderProps {
  onFilesAnalyzed: (files: UploadedFile[]) => void;
  maxFiles?: number;
  acceptedTypes?: string[];
  className?: string;
}

export function EnhancedFileUploader({
  onFilesAnalyzed,
  maxFiles = 10,
  acceptedTypes = ['.pdf', '.docx', '.txt'],
  className = ''
}: EnhancedFileUploaderProps) {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const simulateFileProcessing = useCallback(async (file: File): Promise<UploadedFile> => {
    const uploadedFile: UploadedFile = {
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      size: file.size,
      type: file.type,
      status: 'uploading',
      progress: 0
    };

    // Simulate upload progress
    const uploadInterval = setInterval(() => {
      setFiles(prev => prev.map(f => 
        f.id === uploadedFile.id 
          ? { ...f, progress: Math.min(f.progress + Math.random() * 20, 100) }
          : f
      ));
    }, 200);

    // Simulate upload completion
    await new Promise(resolve => setTimeout(resolve, 500));
    clearInterval(uploadInterval);

    // Start processing
    setFiles(prev => prev.map(f => 
      f.id === uploadedFile.id 
        ? { ...f, status: 'processing', progress: 0 }
        : f
    ));

    // Simulate processing progress
    const processInterval = setInterval(() => {
      setFiles(prev => prev.map(f => 
        f.id === uploadedFile.id 
          ? { ...f, progress: Math.min(f.progress + Math.random() * 15, 100) }
          : f
      ));
    }, 300);

    // Complete processing
    await new Promise(resolve => setTimeout(resolve, 800));
    clearInterval(processInterval);

    // Generate mock analysis based on file type
    const mockAnalysis = {
      wordCount: 2500,
      pageCount: 12,
      keyTopics: ['Machine Learning', 'Data Analysis', 'Research Methodology'],
      extractedCitations: 15,
      readabilityScore: 85
    };

    const mockContent = `Analysis complete for "${file.name}". Document contains research on AI and machine learning with proper academic formatting and citations.`;

    const completedFile: UploadedFile = {
      ...uploadedFile,
      status: 'completed',
      progress: 100,
      content: mockContent,
      analysis: mockAnalysis
    };

    return completedFile;
  }, []);

  const handleFileSelect = useCallback(async (selectedFiles: FileList) => {
    const fileArray = Array.from(selectedFiles);
    
    // Validate file count
    if (files.length + fileArray.length > maxFiles) {
      toast.error(`Maximum ${maxFiles} files allowed`);
      return;
    }

    // Validate file types
    const invalidFiles = fileArray.filter(file => {
      const extension = '.' + file.name.split('.').pop()?.toLowerCase();
      return !acceptedTypes.includes(extension);
    });

    if (invalidFiles.length > 0) {
      toast.error(`Invalid file types: ${invalidFiles.map(f => f.name).join(', ')}`);
      return;
    }

    // Validate file sizes (max 10MB)
    const oversizedFiles = fileArray.filter(file => file.size > 10 * 1024 * 1024);
    if (oversizedFiles.length > 0) {
      toast.error(`Files too large (max 10MB): ${oversizedFiles.map(f => f.name).join(', ')}`);
      return;
    }

    setIsProcessing(true);

    // Add files to state immediately
    const initialFiles = fileArray.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      size: file.size,
      type: file.type,
      status: 'uploading' as const,
      progress: 0
    }));

    setFiles(prev => [...prev, ...initialFiles]);

    try {
      // Process files sequentially
      const processedFiles = [];
      for (const file of fileArray) {
        const processed = await simulateFileProcessing(file);
        processedFiles.push(processed);
        setFiles(prev => prev.map(f => 
          f.name === file.name ? processed : f
        ));
      }

      onFilesAnalyzed(processedFiles);
      toast.success(`${fileArray.length} files processed successfully`);
    } catch (error) {
      toast.error('Error processing files');
      console.error('File processing error:', error);
    } finally {
      setIsProcessing(false);
    }
  }, [files.length, maxFiles, acceptedTypes, onFilesAnalyzed, simulateFileProcessing]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = e.dataTransfer.files;
    if (droppedFiles.length > 0) {
      handleFileSelect(droppedFiles);
    }
  }, [handleFileSelect]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const removeFile = useCallback((fileId: string) => {
    setFiles(prev => prev.filter(f => f.id !== fileId));
  }, []);

  const retryFile = useCallback(async (fileId: string) => {
    const file = files.find(f => f.id === fileId);
    if (!file) return;

    // Reset file status and retry processing
    setFiles(prev => prev.map(f => 
      f.id === fileId 
        ? { ...f, status: 'uploading', progress: 0, error: undefined }
        : f
    ));

    // Create a mock file object for reprocessing
    const mockFile = new File([''], file.name, { type: file.type });
    try {
      const processed = await simulateFileProcessing(mockFile);
      setFiles(prev => prev.map(f => 
        f.id === fileId ? { ...processed, id: fileId } : f
      ));
      toast.success('File reprocessed successfully');
    } catch (error) {
      setFiles(prev => prev.map(f => 
        f.id === fileId 
          ? { ...f, status: 'error', error: 'Processing failed' }
          : f
      ));
      toast.error('Failed to reprocess file');
    }
  }, [files, simulateFileProcessing]);

  const getFileIcon = (fileName: string) => {
    const extension = fileName.split('.').pop()?.toLowerCase();
    switch (extension) {
      case 'pdf':
        return <FileText className="text-red-500" size={20} />;
      case 'doc':
      case 'docx':
        return <FileText className="text-blue-500" size={20} />;
      case 'txt':
        return <File className="text-gray-500" size={20} />;
      default:
        return <File className="text-gray-500" size={20} />;
    }
  };

  const getStatusIcon = (status: UploadedFile['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="text-green-500" size={16} />;
      case 'error':
        return <AlertCircle className="text-red-500" size={16} />;
      default:
        return null;
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Upload Area */}
      <Card 
        className={`border-2 border-dashed transition-all duration-200 ${
          isDragging 
            ? 'border-primary bg-primary/5 scale-105' 
            : 'border-muted-foreground/25 hover:border-primary/50'
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <div className="p-8 text-center">
          <div className={`mx-auto mb-4 p-3 rounded-full w-fit ${
            isDragging ? 'bg-primary text-primary-foreground' : 'bg-muted'
          }`}>
            <Upload size={24} />
          </div>
          
          <h3 className="text-lg font-semibold mb-2">
            {isDragging ? 'Drop files here' : 'Upload Research Files'}
          </h3>
          
          <p className="text-muted-foreground mb-4">
            Drag and drop files here or click to browse
          </p>
          
          <div className="flex flex-wrap justify-center gap-2 mb-4">
            {acceptedTypes.map(type => (
              <Badge key={type} variant="outline">
                {type.toUpperCase()}
              </Badge>
            ))}
          </div>
          
          <div className="text-sm text-muted-foreground mb-6">
            Maximum {maxFiles} files • 10MB max per file
          </div>
          
          <input
            type="file"
            multiple
            accept={acceptedTypes.join(',')}
            onChange={(e) => e.target.files && handleFileSelect(e.target.files)}
            className="hidden"
            id="file-upload"
          />
          
          <Button asChild>
            <label htmlFor="file-upload" className="cursor-pointer">
              <Upload size={16} className="mr-2" />
              Choose Files
            </label>
          </Button>
        </div>
      </Card>

      {/* File List */}
      <AnimatePresence>
        {files.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between">
              <h4 className="font-medium">
                Uploaded Files ({files.length}/{maxFiles})
              </h4>
              {isProcessing && (
                <Badge variant="secondary" className="animate-pulse">
                  Processing...
                </Badge>
              )}
            </div>

            <div className="space-y-3">
              {files.map((file, index) => (
                <motion.div
                  key={file.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-4">
                    <div className="space-y-3">
                      {/* File Header */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          {getFileIcon(file.name)}
                          <div className="flex-1 min-w-0">
                            <p className="font-medium truncate">{file.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {formatFileSize(file.size)}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          {getStatusIcon(file.status)}
                          <Badge variant={
                            file.status === 'completed' ? 'default' :
                            file.status === 'error' ? 'destructive' :
                            'secondary'
                          }>
                            {file.status === 'uploading' ? 'Uploading' :
                             file.status === 'processing' ? 'Processing' :
                             file.status === 'completed' ? 'Completed' :
                             'Error'}
                          </Badge>
                          
                          {file.status === 'error' && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => retryFile(file.id)}
                            >
                              <RotateCcw size={14} />
                            </Button>
                          )}
                          
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeFile(file.id)}
                          >
                            <X size={14} />
                          </Button>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      {(file.status === 'uploading' || file.status === 'processing') && (
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="text-muted-foreground">
                              {file.status === 'uploading' ? 'Uploading...' : 'Analyzing content...'}
                            </span>
                            <span>{Math.round(file.progress)}%</span>
                          </div>
                          <Progress value={file.progress} className="h-2" />
                        </div>
                      )}

                      {/* Error Message */}
                      {file.status === 'error' && file.error && (
                        <div className="text-sm text-destructive bg-destructive/10 p-2 rounded">
                          {file.error}
                        </div>
                      )}

                      {/* Analysis Results */}
                      {file.status === 'completed' && file.analysis && (
                        <div className="bg-muted/50 p-3 rounded-lg space-y-3">
                          <h5 className="font-medium text-sm">Analysis Complete</h5>
                          
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                            <div>
                              <span className="text-muted-foreground">Words:</span>
                              <div className="font-medium">{file.analysis.wordCount.toLocaleString()}</div>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Pages:</span>
                              <div className="font-medium">{file.analysis.pageCount}</div>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Citations:</span>
                              <div className="font-medium">{file.analysis.extractedCitations}</div>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Readability:</span>
                              <div className="font-medium">{file.analysis.readabilityScore}/100</div>
                            </div>
                          </div>

                          <div>
                            <span className="text-muted-foreground text-sm">Key Topics:</span>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {file.analysis.keyTopics.map(topic => (
                                <Badge key={topic} variant="outline" className="text-xs">
                                  {topic}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 pt-2 border-t">
                            <Button variant="outline" size="sm" className="gap-1">
                              <Eye size={14} />
                              Preview
                            </Button>
                            <Button variant="outline" size="sm" className="gap-1">
                              <Download size={14} />
                              Download
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}