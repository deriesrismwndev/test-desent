"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useWorkspaceStore } from "../store/useWorkspaceStore";
import { zones } from "../data/items";
import { Plus, ChevronDown, Sparkles } from "lucide-react";

export default function ZoneCards() {
  const { addItem, expandedZone, setExpandedZone } = useWorkspaceStore();

  return (
    <div className="border-t border-violet-500/[0.06] glass">
      {/* Section header */}
      <div className="flex items-center justify-between px-5 pt-3 pb-2 lg:px-8">
        <div className="flex items-center gap-2.5">
          <div className="flex h-5 w-5 items-center justify-center rounded-md bg-cyan-500/10">
            <Sparkles className="h-3 w-3 text-cyan-400" />
          </div>
          <h3 className="text-[11px] font-bold text-zinc-300 tracking-wide uppercase">
            Themed Zones
          </h3>
        </div>
        <p className="text-[9px] text-zinc-700">
          Expand to discover themed items
        </p>
      </div>

      {/* Zone cards */}
      <div className="flex gap-3 overflow-x-auto px-5 pb-4 lg:px-8 custom-scrollbar-horizontal">
        {zones.map((zone, idx) => (
          <motion.div
            key={zone.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08, duration: 0.4 }}
            className="flex-shrink-0"
          >
            <div
              className={`relative w-56 rounded-2xl transition-all duration-300 overflow-hidden ${
                expandedZone === zone.id
                  ? "glass-card !border-violet-500/15"
                  : "glass-card"
              }`}
            >
              {/* Zone header */}
              <button
                onClick={() => setExpandedZone(zone.id)}
                className="flex w-full items-center justify-between p-3.5 group"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${zone.gradient} text-xl transition-transform duration-300 group-hover:scale-110`}
                  >
                    {zone.icon}
                  </div>
                  <div className="text-left">
                    <p className="text-[11px] font-semibold text-zinc-200">
                      {zone.name}
                    </p>
                    <p className="text-[9px] text-zinc-600">
                      {zone.items.length} items available
                    </p>
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: expandedZone === zone.id ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex h-6 w-6 items-center justify-center rounded-lg bg-zinc-800/40"
                >
                  <ChevronDown className="h-3.5 w-3.5 text-zinc-600" />
                </motion.div>
              </button>

              {/* Expanded items */}
              <AnimatePresence>
                {expandedZone === zone.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-zinc-800/30 p-2.5 space-y-1.5">
                      {zone.items.map((item, itemIdx) => (
                        <motion.button
                          key={item.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: itemIdx * 0.1 }}
                          whileHover={{ x: 3 }}
                          whileTap={{ scale: 0.98 }}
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
                          className="flex w-full items-center justify-between rounded-xl bg-zinc-800/20 px-3 py-2.5 transition-all hover:bg-zinc-800/50 group/item border border-transparent hover:border-violet-500/10"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="text-base">{item.icon}</span>
                            <div className="text-left">
                              <span className="text-[10px] text-zinc-300 font-medium block">
                                {item.name}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <span className="text-[10px] text-zinc-500 font-semibold">
                              ${item.price}
                              <span className="text-zinc-700 font-normal">/mo</span>
                            </span>
                            <div className="flex h-5 w-5 items-center justify-center rounded-md bg-violet-500/10 group-hover/item:bg-violet-500/20 transition-colors">
                              <Plus className="h-3 w-3 text-violet-400" />
                            </div>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
