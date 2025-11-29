
import { useState, useRef } from 'react';
import CommonButton from '@/components/CommonButton';
import { Card, CardContent } from '@/components/ui/card';
import { Upload, Download, FileText, CheckCircle2, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

const ConverterTool = () => {
  const [dragActive, setDragActive] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [converting, setConverting] = useState(false);
  const [converted, setConverted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleFiles = (fileList: File[]) => {
    const validFiles = fileList.filter(file => 
      file.name.toLowerCase().endsWith('.3dm')
    );
    
    if (validFiles.length === 0) {
      toast.error('Please select valid .3dm files');
      return;
    }
    
    setFiles(validFiles);
    setConverted(false);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(Array.from(e.target.files));
    }
  };

  const handleConvert = async () => {
    if (files.length === 0) return;
    
    setConverting(true);
    
    // Simulate conversion process
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setConverting(false);
    setConverted(true);
    toast.success('Conversion completed successfully!');
  };

  const handleDownload = () => {
    // Simulate download
    toast.success('Download started!');
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Upload Area */}
      <Card className="border-2 border-dashed border-luxury-200 bg-luxury-50/30 backdrop-blur-sm">
        <CardContent className="p-8">
          <div
            className={`relative transition-all duration-300 ${
              dragActive ? 'scale-105' : ''
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".3dm, .glb"
              onChange={handleFileInput}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            
            <div className="text-center">
              <Upload className="mx-auto h-16 w-16 text-luxury-400 mb-4" />
              <h3 className="font-playfair text-xl font-semibold text-luxury-900 mb-2">
                Upload Your 3DM Files
              </h3>
              <p className="text-luxury-600 font-montserrat mb-4">
                Drag and drop your .3dm files here, or click to browse
              </p>
              <CommonButton
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
              >
                Choose Files
              </CommonButton>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* File List */}
      {files.length > 0 && (
        <Card className="bg-white/80 backdrop-blur-sm border border-luxury-200">
          <CardContent className="p-6">
            <h4 className="font-playfair font-semibold text-luxury-900 mb-4">
              Selected Files ({files.length})
            </h4>
            <div className="space-y-2">
              {files.map((file, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-luxury-50 rounded-lg">
                  <FileText className="h-5 w-5 text-luxury-600" />
                  <span className="font-montserrat text-luxury-800 flex-1">{file.name}</span>
                  <span className="font-montserrat text-sm text-luxury-500">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </span>
                  {converted && (
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Convert Button */}
      {files.length > 0 && !converted && (
        <div className="text-center">
          <CommonButton
            onClick={handleConvert}
            disabled={converting}
            variant="primary"
            size="lg"
            className="bg-gradient-to-r from-luxury-600 to-luxury-800"
          >
            {converting ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Converting...
              </>
            ) : (
              'Convert to GLB'
            )}
          </CommonButton>
        </div>
      )}

      {/* Download Section */}
      {converted && (
        <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
          <CardContent className="p-6 text-center">
            <CheckCircle2 className="mx-auto h-16 w-16 text-green-600 mb-4" />
            <h3 className="font-playfair text-xl font-semibold text-green-900 mb-2">
              Conversion Complete!
            </h3>
            <p className="text-green-700 font-montserrat mb-4">
              Your GLB files are ready for download
            </p>
            <CommonButton
              onClick={handleDownload}
              variant="primary"
              icon={Download}
              iconPosition="left"
              className="bg-green-600 hover:bg-green-700"
            >
              Download GLB Files
            </CommonButton>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ConverterTool;
