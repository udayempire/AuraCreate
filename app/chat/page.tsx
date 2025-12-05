"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Sparkles, Upload, X, FileImage } from "lucide-react";

// Navigation Header (matching landing page)
const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-brand-dark/50 backdrop-blur-md supports-[backdrop-filter]:bg-brand-dark/50">
    <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <Link href="/" className="flex items-center gap-2">
        <Sparkles className="w-6 h-6 text-brand-accent" />
        <span className="text-lg font-semibold text-white tracking-tight">
          AuraCreate.
        </span>
      </Link>
    </div>
  </nav>
);

export default function ChatPage() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [description, setDescription] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setUploadedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <main className="min-h-screen bg-brand-dark bg-premium-noise text-slate-200 relative antialiased selection:bg-brand-accent/30 selection:text-white font-sans">
      <Navbar />
      
      <div className="flex items-center justify-center min-h-screen pt-16 pb-12 px-6">
        <div className="w-full max-w-3xl">
          {/* Main Upload Box */}
          <div className="bg-brand-charcoal/80 border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-sm shadow-2xl relative overflow-hidden">
            {/* Decorative gradient blob */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-brand-accent/10 to-brand-slate/10 rounded-[3rem] blur-3xl -z-10 opacity-50"></div>
            
            <div className="relative z-10">
              {/* Header */}
              <div className="text-center mb-8">
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-3 tracking-tight">
                  Upload Your Product
                </h1>
                <p className="text-zinc-400 text-lg">
                  Upload an image and describe what your product has
                </p>
              </div>

              {/* Image Upload Area */}
              <div className="mb-8">
                {!uploadedImage ? (
                  <div
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    className="border-2 border-dashed border-white/20 rounded-2xl p-12 text-center cursor-pointer hover:border-brand-accent/50 hover:bg-brand-accent/5 transition-all duration-300 group"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-16 h-16 bg-brand-accent/10 rounded-full flex items-center justify-center group-hover:bg-brand-accent/20 transition-colors">
                        <Upload className="w-8 h-8 text-brand-accent" />
                      </div>
                      <div>
                        <p className="text-white font-medium mb-1">
                          Click to upload or drag and drop
                        </p>
                        <p className="text-zinc-500 text-sm">
                          PNG, JPG, GIF up to 10MB
                        </p>
                      </div>
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </div>
                ) : (
                  <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-black/40">
                    <div className="relative aspect-video w-full">
                      <Image
                        src={uploadedImage}
                        alt="Uploaded product"
                        fill
                        className="object-contain"
                      />
                    </div>
                    <button
                      onClick={handleRemoveImage}
                      className="absolute top-4 right-4 w-10 h-10 bg-brand-charcoal/90 hover:bg-brand-charcoal border border-white/20 rounded-full flex items-center justify-center transition-all hover:scale-110 group"
                    >
                      <X className="w-5 h-5 text-white group-hover:text-brand-accent transition-colors" />
                    </button>
                  </div>
                )}
              </div>

              {/* Description Text Area */}
              <div className="mb-8">
                <label htmlFor="description" className="block text-white font-medium mb-3 text-sm uppercase tracking-wider">
                  Product Description
                </label>
                <textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe what your product has... e.g., 'A luxurious serum bottle with gold accents, premium packaging, and a sleek dropper design. Perfect for skincare routines.'"
                  className="w-full h-40 bg-black/40 border border-white/10 rounded-xl p-4 text-white placeholder-zinc-500 focus:outline-none focus:border-brand-accent/50 focus:ring-2 focus:ring-brand-accent/20 transition-all resize-none"
                />
                <p className="text-zinc-500 text-xs mt-2">
                  {description.length} characters
                </p>
              </div>

              {/* Action Button */}
              <button
                disabled={!uploadedImage || !description.trim()}
                className="w-full bg-brand-accent text-brand-dark px-8 py-4 rounded-full font-bold text-lg hover:bg-brand-accent-muted disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-[0_0_30px_rgba(212,175,55,0.2)] hover:shadow-[0_0_40px_rgba(212,175,55,0.4)] hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                <Sparkles className="w-5 h-5" />
                Generate Image
              </button>
            </div>
          </div>

          {/* Helper Text */}
          <p className="text-center text-zinc-500 text-sm mt-6">
            Upload your product image and describe its features to generate stunning visuals
          </p>
        </div>
      </div>
    </main>
  );
}

