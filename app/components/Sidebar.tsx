"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useWorkspaceStore } from "../store/useWorkspaceStore";
import { furnitureItems } from "../data/items";
import { Category, FurnitureItem } from "../types";
import { Plus, Armchair, Monitor, Lamp, ChevronRight } from "lucide-react";
import Image from "next/image";

const categories: { id: Category; label: string; icon: React.ReactNode }[] = [
  { id: "chairs", label: "Chairs", icon: <Armchair className="h-3.5 w-3.5" /> },
  { id: "desks", label: "Desks", icon: <Monitor className="h-3.5 w-3.5" /> },
  { id: "accessories", label: "Accessories", icon: <Lamp className="h-3.5 w-3.5" /> },
];

// Map item IDs to generated images
const itemImages: Record<string, string> = {
  "office-chair": "/chair.png",
  "ergonomic-chair": "/chair.png",
  "gaming-chair": "/chair.png",
  "monitor": "/monitor.png",
};

function ItemCard({ item, index }: { item: FurnitureItem; index: number }) {
  const addItem = useWorkspaceStore((s) => s.addItem);
  const placedItems = useWorkspaceStore((s) => s.placedItems);
  const count = placedItems.filter((p) => p.itemId === item.id).length;
  const hasImage = itemImages[item.id];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ delay: index * 0.05 }}
      className="group relative glass-card rounded-2xl overflow-hidden"
    >
      {/* Count badge */}
      {count > 0 && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-2 right-2 z-10 flex h-5 min-w-5 items-center justify-center rounded-full bg-violet-500 text-[9px] font-bold text-white shadow-lg shadow-violet-500/40 px-1.5"
        >
          {count}
        </motion.div>
      )}

      {/* Item visual */}
      <div className="relative h-24 flex items-center justify-center overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-violet-500/[0.03] to-transparent" />

        {hasImage ? (
          <Image
            src={hasImage}
            alt={item.name}
            width={80}
            height={80}
            className="object-contain group-hover:scale-110 transition-transform duration-500 drop-shadow-[0_0_12px_rgba(139,92,246,0.15)]"
          />
        ) : (
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-800/40 text-3xl group-hover:scale-110 transition-transform duration-300">
            {item.icon}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="px-3 pb-3 pt-1">
        <div className="flex items-start justify-between gap-1">
          <div>
            <p className="text-[11px] font-semibold text-zinc-200 leading-tight">
              {item.name}
            </p>
            <p className="text-[9px] text-zinc-600 mt-0.5 line-clamp-1">
              {item.description}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between mt-2.5">
          <div className="flex items-baseline gap-0.5">
            <span className="text-[13px] font-bold text-white">${item.price}</span>
            <span className="text-[9px] text-zinc-600">/mo</span>
          </div>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={() =>
              addItem({
                itemId: item.id,
                name: item.name,
                icon: item.icon,
                price: item.price,
                width: item.width,
                height: item.height,
              })
            }
            className="flex items-center gap-1 rounded-lg bg-violet-500/10 border border-violet-500/20 px-2.5 py-1.5 text-[10px] font-semibold text-violet-400 transition-all hover:bg-violet-500/20 hover:border-violet-500/40 hover:shadow-lg hover:shadow-violet-500/10"
          >
            <Plus className="h-3 w-3" />
            Add
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export default function Sidebar() {
  const { activeCategory, setActiveCategory } = useWorkspaceStore();
  const filteredItems = furnitureItems.filter(
    (item) => item.category === activeCategory
  );
  const categoryCount = (cat: Category) =>
    furnitureItems.filter((i) => i.category === cat).length;

  return (
    <aside className="flex h-full w-[280px] flex-shrink-0 flex-col glass border-r border-violet-500/[0.06] lg:w-[300px]">
      {/* Title */}
      <div className="px-4 pt-4 pb-2">
        <h2 className="text-xs font-bold text-zinc-300 tracking-wide">Furniture Catalog</h2>
        <p className="text-[9px] text-zinc-600 mt-0.5">Browse & add items to your workspace</p>
      </div>

      {/* Category Tabs */}
      <div className="flex mx-3 p-1 rounded-xl bg-zinc-900/50 border border-zinc-800/30 mb-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`relative flex-1 flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-[10px] font-medium transition-all duration-300 ${
              activeCategory === cat.id
                ? "text-violet-300"
                : "text-zinc-600 hover:text-zinc-400"
            }`}
          >
            {activeCategory === cat.id && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 rounded-lg bg-violet-500/10 border border-violet-500/20"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative flex items-center gap-1.5">
              {cat.icon}
              {cat.label}
              <span className="text-[8px] text-zinc-600 ml-0.5">
                {categoryCount(cat.id)}
              </span>
            </span>
          </button>
        ))}
      </div>

      {/* Items Grid */}
      <div className="flex-1 overflow-y-auto p-3 custom-scrollbar">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={{ duration: 0.15 }}
            className="grid grid-cols-2 gap-2"
          >
            {filteredItems.map((item, idx) => (
              <ItemCard key={item.id} item={item} index={idx} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div className="border-t border-zinc-800/30 p-3">
        <div className="rounded-xl bg-gradient-to-r from-violet-500/[0.06] to-cyan-500/[0.06] border border-violet-500/10 p-3 flex items-center gap-2">
          <div className="flex-shrink-0 h-8 w-8 rounded-lg bg-violet-500/10 flex items-center justify-center">
            <ChevronRight className="h-4 w-4 text-violet-400" />
          </div>
          <div>
            <p className="text-[10px] text-zinc-400 font-medium">Quick Tip</p>
            <p className="text-[9px] text-zinc-600 leading-relaxed">
              Drag items on canvas to reposition. Click to select & delete.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
