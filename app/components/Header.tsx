"use client";

import { motion } from "framer-motion";
import { useWorkspaceStore } from "../store/useWorkspaceStore";
import { Sparkles, Trash2, ShoppingBag } from "lucide-react";

export default function Header() {
  const { placedItems, setRentModalOpen, clearWorkspace } = useWorkspaceStore();
  const totalPrice = placedItems.reduce((sum, item) => sum + item.price, 0);
  const itemCount = placedItems.length;

  return (
    <header className="relative z-20 gradient-border">
      <div className="glass px-5 lg:px-8">
        <div className="mx-auto flex h-[60px] max-w-[2000px] items-center justify-between">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 shadow-lg shadow-violet-500/20">
              <Sparkles className="h-5 w-5 text-white" />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 blur-lg opacity-40" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">
                <span className="bg-gradient-to-r from-white to-zinc-300 bg-clip-text text-transparent">
                  DeSent
                </span>
                <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                  Studio
                </span>
              </h1>
              <p className="text-[9px] text-zinc-600 tracking-[0.2em] uppercase -mt-0.5">
                Design Your Workspace
              </p>
            </div>
          </motion.div>

          {/* Center - Stats */}
          <motion.div
            className="hidden md:flex items-center gap-4"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <div className="flex items-center gap-2.5 rounded-xl glass-card px-4 py-2">
              <div className="relative">
                <div className="h-2 w-2 rounded-full bg-violet-500" />
                <div className="absolute inset-0 h-2 w-2 rounded-full bg-violet-500 animate-ping opacity-30" />
              </div>
              <span className="text-[11px] text-zinc-500">
                <motion.span
                  key={itemCount}
                  initial={{ scale: 1.5, color: "#8b5cf6" }}
                  animate={{ scale: 1, color: "#ffffff" }}
                  className="font-bold"
                >
                  {itemCount}
                </motion.span>{" "}
                items
              </span>
            </div>

            <div className="flex items-center gap-2 rounded-xl glass-card px-4 py-2">
              <div className="h-5 w-5 rounded-md bg-emerald-500/10 flex items-center justify-center">
                <span className="text-[10px] text-emerald-400 font-bold">$</span>
              </div>
              <span className="text-[11px]">
                <motion.span
                  key={totalPrice}
                  initial={{ scale: 1.3, color: "#34d399" }}
                  animate={{ scale: 1, color: "#34d399" }}
                  className="font-bold"
                >
                  {totalPrice}
                </motion.span>
                <span className="text-zinc-600">/mo</span>
              </span>
            </div>
          </motion.div>

          {/* Actions */}
          <motion.div
            className="flex items-center gap-2.5"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            {itemCount > 0 && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={clearWorkspace}
                className="flex items-center gap-1.5 rounded-xl glass-card px-3.5 py-2 text-[11px] text-zinc-500 hover:text-red-400 hover:border-red-500/20 transition-all duration-300"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Clear</span>
              </motion.button>
            )}

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setRentModalOpen(true)}
              disabled={itemCount === 0}
              className="group relative flex items-center gap-2 rounded-xl px-5 py-2.5 text-[12px] font-semibold text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed overflow-hidden"
            >
              {/* Button gradient bg */}
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-violet-500 to-cyan-500 rounded-xl" />
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-violet-500 to-cyan-500 rounded-xl blur-xl opacity-40 group-hover:opacity-60 transition-opacity" />
              <div className="relative flex items-center gap-2">
                <ShoppingBag className="h-4 w-4" />
                <span>Rent Setup</span>
                {totalPrice > 0 && (
                  <span className="rounded-full bg-white/15 px-2 py-0.5 text-[9px] font-medium">
                    ${totalPrice}
                  </span>
                )}
              </div>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </header>
  );
}
