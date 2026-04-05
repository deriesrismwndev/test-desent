"use client";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Canvas from "./components/Canvas";
import ZoneCards from "./components/ZoneCards";
import RentModal from "./components/RentModal";

export default function Home() {
  return (
    <div className="flex h-full flex-col overflow-hidden">
      {/* Header */}
      <Header />

      {/* Main content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar catalog */}
        <Sidebar />

        {/* Workspace area */}
        <div className="flex flex-1 flex-col overflow-hidden">
          {/* Canvas */}
          <Canvas />

          {/* Bottom zone cards */}
          <ZoneCards />
        </div>
      </div>

      {/* Rent Modal */}
      <RentModal />
    </div>
  );
}
