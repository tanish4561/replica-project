import AboutMeWidget from "@/components/AboutMeWidget";
import GalleryWidget from "@/components/GalleryWidget";

const Index = () => {
  return (
    <div className="min-h-screen bg-background animate-fade-in">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 min-h-[calc(100vh-2rem)] sm:min-h-[calc(100vh-4rem)] lg:min-h-[calc(100vh-6rem)]">
          {/* Left side - empty for laptop screens */}
          <div className="hidden lg:flex items-center justify-center">
          </div>
          
          {/* Right side - widgets */}
          <div className="flex flex-col gap-6 sm:gap-8 justify-center w-full max-w-2xl mx-auto lg:mx-0">
            <AboutMeWidget />
            <GalleryWidget />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
