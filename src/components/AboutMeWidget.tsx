import { useState } from "react";
import { HelpCircle } from "lucide-react";

type Tab = "About Me" | "Experiences" | "Recommended";

const AboutMeWidget = () => {
  const [activeTab, setActiveTab] = useState<Tab>("About Me");

  const content = {
    "About Me": `Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now.

I was born and raised in Albany, NY& have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9-10 AM. This is a...`,
    "Experiences": "Coming soon...",
    "Recommended": "Coming soon...",
  };

  return (
    <div className="bg-widget rounded-[1.2rem] p-4 sm:p-6 shadow-2xl animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start gap-3 mb-6">
        <button className="text-muted-foreground hover:text-foreground transition-all hover:scale-110 active:scale-95">
          <HelpCircle className="w-5 h-5" />
        </button>
        <div className="flex gap-1 bg-secondary/30 rounded-[1.2rem] p-1 flex-1">
          {(["About Me", "Experiences", "Recommended"] as Tab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 px-4 sm:px-6 py-3 rounded-[1rem] text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === tab
                  ? "bg-tab-active text-foreground shadow-[0_4px_20px_rgb(0,0,0,0.5)] scale-105"
                  : "text-muted-foreground hover:text-foreground hover:bg-background/50 hover:scale-105"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
      <div className="px-2 text-muted-foreground leading-relaxed text-sm whitespace-pre-line animate-fade-in">
        {content[activeTab]}
      </div>
    </div>
  );
};

export default AboutMeWidget;
