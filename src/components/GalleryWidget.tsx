import { useState, useRef } from "react";
import { HelpCircle, ChevronLeft, ChevronRight, Plus, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const GalleryWidget = () => {
  const [images, setImages] = useState([
    "https://picsum.photos/id/1015/200/150",
    "https://picsum.photos/id/1025/200/150",
    "https://picsum.photos/id/1035/200/150",
  ]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleAddImage = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const imageUrl = event.target?.result as string;
          setImages((prev) => [...prev, imageUrl]);
          toast({
            title: "Image added",
            description: "Your image has been added to the gallery",
          });
        };
        reader.readAsDataURL(file);
      }
    });

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handlePrevious = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 3));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(images.length - 3, prev + 3));
  };

  const handleDeleteImage = (indexToDelete: number) => {
    setImages((prev) => prev.filter((_, index) => index !== indexToDelete));
    toast({
      title: "Image removed",
      description: "The image has been removed from your gallery",
    });
    
    // Adjust currentIndex if needed
    if (currentIndex >= images.length - 3) {
      setCurrentIndex(Math.max(0, images.length - 4));
    }
  };

  const displayedImages = images.slice(currentIndex, currentIndex + 3);

  return (
    <div className="bg-widget rounded-[1.2rem] p-4 sm:p-6 shadow-2xl animate-fade-in">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        multiple
        className="hidden"
      />
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <button className="text-muted-foreground hover:text-foreground transition-all hover:scale-110 active:scale-95">
            <HelpCircle className="w-5 h-5" />
          </button>
          <div className="bg-secondary/30 rounded-[1.2rem] px-6 py-3">
            <h2 className="text-sm font-medium text-foreground">Gallery</h2>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleAddImage}
            className="flex items-center gap-2 bg-secondary/80 hover:bg-secondary rounded-full px-6 py-3 text-xs font-medium text-foreground transition-all shadow-[0_8px_30px_rgb(0,0,0,0.6)] hover:shadow-[0_8px_40px_rgb(0,0,0,0.8)] hover:scale-105 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            ADD IMAGE
          </button>
          <div className="flex gap-3">
            <button 
              onClick={handlePrevious}
              disabled={currentIndex === 0}
              className="bg-secondary/80 hover:bg-secondary rounded-full p-3 transition-all shadow-[0_8px_30px_rgb(0,0,0,0.6)] hover:shadow-[0_8px_40px_rgb(0,0,0,0.8)] disabled:opacity-50 disabled:cursor-not-allowed hover:scale-110 active:scale-95"
            >
              <ChevronLeft className="w-5 h-5 text-muted-foreground" />
            </button>
            <button 
              onClick={handleNext}
              disabled={currentIndex >= images.length - 3}
              className="bg-secondary/80 hover:bg-secondary rounded-full p-3 transition-all shadow-[0_8px_30px_rgb(0,0,0,0.6)] hover:shadow-[0_8px_40px_rgb(0,0,0,0.8)] disabled:opacity-50 disabled:cursor-not-allowed hover:scale-110 active:scale-95"
            >
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {displayedImages.map((image, index) => (
          <div
            key={currentIndex + index}
            className="relative aspect-square rounded-[1rem] overflow-hidden bg-muted hover:scale-105 transition-all duration-300 cursor-pointer shadow-xl hover:shadow-2xl hover:shadow-primary/20 group animate-scale-in"
          >
            <img
              src={image}
              alt={`Gallery image ${currentIndex + index + 1}`}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <button
              onClick={() => handleDeleteImage(currentIndex + index)}
              className="absolute top-2 right-2 bg-destructive/90 hover:bg-destructive text-destructive-foreground rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:scale-110 active:scale-95"
              aria-label="Delete image"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GalleryWidget;
