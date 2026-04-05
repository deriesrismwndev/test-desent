"use client";

import { useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWorkspaceStore } from "../store/useWorkspaceStore";
import CanvasItem from "./CanvasItem";
import { MousePointerClick, Layers, Maximize2 } from "lucide-react";
import Image from "next/image";

function AmbientParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-violet-400/30"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30 - Math.random() * 30, 0],
            x: [0, (Math.random() - 0.5) * 40, 0],
            opacity: [0, 0.6, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 4 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 6,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

export default function Canvas() {
  const { placedItems, selectedItemId, selectItem } = useWorkspaceStore();
  const constraintsRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative flex-1 flex flex-col overflow-hidden">
      {/* Top bar */}
      <div className="absolute top-4 left-4 z-20 flex items-center gap-2.5">
        <div className="flex items-center gap-2 rounded-xl glass px-3 py-2">
          <Layers className="h-3.5 w-3.5 text-violet-400" />
          <span className="text-[11px] text-zinc-400 font-medium">Canvas</span>
        </div>
        <div className="flex items-center gap-1.5 rounded-xl glass px-3 py-2">
          <Maximize2 className="h-3 w-3 text-zinc-600" />
          <span className="text-[10px] text-zinc-600">
            {placedItems.length} objects
          </span>
        </div>
      </div>

      {/* Full canvas area */}
      <div
        ref={constraintsRef}
        onClick={() => selectItem(null)}
        className="relative flex-1 canvas-grid overflow-hidden"
      >
        {/* Ambient particles */}
        <AmbientParticles />

        {/* Center glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-violet-500/[0.02] blur-[100px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-cyan-500/[0.015] blur-[80px]" />
        </div>

        {/* Desk hero illustration - semi transparent */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="relative opacity-[0.12] group">
            <Image
              src="/desk-hero.png"
              alt="Workspace"
              width={420}
              height={420}
              className="object-contain select-none"
              priority
            />
            {/* Subtle glow beneath */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-8 bg-violet-500/20 rounded-full blur-3xl" />
          </div>
        </div>

        {/* Floor/platform area */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="relative">
            {/* Platform ellipse */}
            <div
              className="w-[600px] h-[350px] rounded-[50%] border border-zinc-800/20 bg-gradient-to-b from-transparent via-violet-500/[0.02] to-transparent"
              style={{ transform: "perspective(800px) rotateX(60deg)" }}
            />
          </div>
        </div>

        {/* Empty state overlay */}
        <AnimatePresence>
          {placedItems.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
            >
              <div className="flex flex-col items-center gap-4 text-center">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="relative"
                >
                  <div className="flex h-20 w-20 items-center justify-center rounded-3xl glass-card">
                    <MousePointerClick className="h-8 w-8 text-violet-400/60" />
                  </div>
                  <div className="absolute -inset-2 rounded-3xl bg-violet-500/5 blur-xl" />
                </motion.div>
                <div>
                  <p className="text-sm font-semibold text-zinc-500">
                    Start designing your workspace
                  </p>
                  <p className="text-[11px] text-zinc-700 mt-1.5 max-w-[240px]">
                    Add furniture from the sidebar or themed zones below
                  </p>
                </div>
                <div className="flex items-center gap-3 mt-1">
                  {["🪑", "🖥️", "🌿"].map((emoji, i) => (
                    <motion.div
                      key={i}
                      animate={{ y: [0, -5, 0] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.3,
                        ease: "easeInOut",
                      }}
                      className="h-10 w-10 rounded-xl glass-card flex items-center justify-center text-lg"
                    >
                      {emoji}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Placed items */}
        <AnimatePresence>
          {placedItems.map((item) => (
            <CanvasItem
              key={item.instanceId}
              instanceId={item.instanceId}
              name={item.name}
              icon={item.icon}
              price={item.price}
              x={item.x}
              y={item.y}
              width={item.width}
              height={item.height}
              isSelected={selectedItemId === item.instanceId}
              constraintsRef={constraintsRef}
            />
          ))}
        </AnimatePresence>

        {/* Corner decorations */}
        <div className="absolute top-4 right-4 w-12 h-12 border-t border-r border-violet-500/10 rounded-tr-2xl" />
        <div className="absolute bottom-4 left-4 w-12 h-12 border-b border-l border-violet-500/10 rounded-bl-2xl" />
        <div className="absolute bottom-4 right-4 w-12 h-12 border-b border-r border-violet-500/10 rounded-br-2xl" />
        <div className="absolute top-4 left-[300px] w-12 h-12 border-t border-l border-violet-500/10 rounded-tl-2xl" />
      </div>
    </div>
  );
}
