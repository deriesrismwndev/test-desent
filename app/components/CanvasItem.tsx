"use client";

import { motion } from "framer-motion";
import { X, Move } from "lucide-react";
import { useWorkspaceStore } from "../store/useWorkspaceStore";

interface CanvasItemProps {
  instanceId: string;
  name: string;
  icon: string;
  price: number;
  x: number;
  y: number;
  width: number;
  height: number;
  isSelected: boolean;
  constraintsRef: React.RefObject<HTMLDivElement | null>;
}

export default function CanvasItem({
  instanceId,
  name,
  icon,
  price,
  x,
  y,
  width,
  height,
  isSelected,
  constraintsRef,
}: CanvasItemProps) {
  const { selectItem, removeItem, updateItemPosition } = useWorkspaceStore();

  return (
    <motion.div
      drag
      dragConstraints={constraintsRef}
      dragMomentum={false}
      dragElastic={0.05}
      onDragEnd={(_, info) => {
        updateItemPosition(instanceId, x + info.offset.x, y + info.offset.y);
      }}
      onClick={(e) => {
        e.stopPropagation();
        selectItem(isSelected ? null : instanceId);
      }}
      initial={{ opacity: 0, scale: 0, y: y - 20 }}
      animate={{
        opacity: 1,
        scale: 1,
        x: x,
        y: y,
      }}
      exit={{ opacity: 0, scale: 0 }}
      whileHover={{ scale: 1.08 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 25,
      }}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: Math.max(width, 75),
        height: Math.max(height, 75),
        zIndex: isSelected ? 50 : 10,
      }}
      className={`group cursor-grab active:cursor-grabbing`}
    >
      {/* Shadow under the item */}
      <div
        className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-3 rounded-full blur-lg transition-all duration-300 ${
          isSelected
            ? "bg-violet-500/30"
            : "bg-black/30 group-hover:bg-violet-500/15"
        }`}
      />

      {/* Main card */}
      <div
        className={`relative h-full w-full flex flex-col items-center justify-center rounded-2xl backdrop-blur-md transition-all duration-300 ${
          isSelected
            ? "bg-violet-500/10 border-violet-400/40 shadow-xl shadow-violet-500/15 ring-1 ring-violet-500/20"
            : "bg-zinc-800/40 border-zinc-700/20 group-hover:bg-zinc-700/40 group-hover:border-zinc-600/30"
        } border`}
      >
        {/* Delete button */}
        {isSelected && (
          <motion.button
            initial={{ opacity: 0, scale: 0.3, y: 5 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            onClick={(e) => {
              e.stopPropagation();
              removeItem(instanceId);
            }}
            className="absolute -top-2.5 -right-2.5 z-50 flex h-6 w-6 items-center justify-center rounded-full bg-red-500/90 text-white shadow-lg shadow-red-500/30 hover:bg-red-400 transition-all border border-red-400/30"
          >
            <X className="h-3 w-3" />
          </motion.button>
        )}

        {/* Move indicator */}
        {isSelected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex h-5 items-center gap-0.5 rounded-full bg-zinc-800/90 border border-zinc-700/50 px-2"
          >
            <Move className="h-2.5 w-2.5 text-zinc-500" />
            <span className="text-[7px] text-zinc-500 font-medium">drag</span>
          </motion.div>
        )}

        {/* Item content */}
        <span className="text-2xl leading-none select-none pointer-events-none drop-shadow-lg">
          {icon}
        </span>
        <span className="mt-1.5 text-[9px] font-semibold text-zinc-200 text-center leading-tight select-none pointer-events-none truncate max-w-full px-2">
          {name}
        </span>
        <span className="text-[8px] text-violet-400/70 font-medium select-none pointer-events-none">
          ${price}/mo
        </span>
      </div>

      {/* Selected glow */}
      {isSelected && (
        <div className="absolute -inset-3 -z-10 rounded-3xl bg-violet-500/5 blur-2xl" />
      )}
    </motion.div>
  );
}
