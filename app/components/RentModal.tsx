"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useWorkspaceStore } from "../store/useWorkspaceStore";
import { X, Check, Package, CreditCard, Sparkles } from "lucide-react";

export default function RentModal() {
  const { isRentModalOpen, setRentModalOpen, placedItems } = useWorkspaceStore();
  const totalPrice = placedItems.reduce((sum, item) => sum + item.price, 0);

  const groupedItems = placedItems.reduce(
    (acc, item) => {
      const existing = acc.find((g) => g.itemId === item.itemId);
      if (existing) {
        existing.count++;
      } else {
        acc.push({
          itemId: item.itemId,
          name: item.name,
          icon: item.icon,
          price: item.price,
          count: 1,
        });
      }
      return acc;
    },
    [] as { itemId: string; name: string; icon: string; price: number; count: number }[]
  );

  return (
    <AnimatePresence>
      {isRentModalOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setRentModalOpen(false)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", stiffness: 350, damping: 30 }}
            className="fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2"
          >
            <div className="mx-4 rounded-3xl border border-violet-500/10 bg-zinc-900/98 backdrop-blur-2xl shadow-2xl shadow-violet-500/5 overflow-hidden">
              {/* Header with gradient */}
              <div className="relative overflow-hidden p-6 pb-5">
                {/* Background gradient blobs */}
                <div className="absolute top-0 left-0 w-40 h-40 rounded-full bg-violet-500/10 blur-[60px]" />
                <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-cyan-500/10 blur-[60px]" />

                <button
                  onClick={() => setRentModalOpen(false)}
                  className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-xl bg-zinc-800/60 text-zinc-500 hover:text-white hover:bg-zinc-700/80 transition-all border border-zinc-700/30"
                >
                  <X className="h-4 w-4" />
                </button>

                <div className="relative flex items-center gap-4">
                  <div className="relative">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 shadow-lg shadow-violet-500/20">
                      <Package className="h-7 w-7 text-white" />
                    </div>
                    <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 blur-xl opacity-30" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">
                      Rent Your Setup
                    </h2>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      {groupedItems.length} unique items in your workspace
                    </p>
                  </div>
                </div>
              </div>

              {/* Items list */}
              <div className="max-h-64 overflow-y-auto px-6 space-y-2 custom-scrollbar">
                {groupedItems.map((item, idx) => (
                  <motion.div
                    key={item.itemId}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex items-center justify-between rounded-2xl glass-card px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-800/60 text-xl">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-sm text-zinc-200 font-semibold">
                          {item.name}
                        </p>
                        <p className="text-[10px] text-zinc-600">
                          ${item.price}/mo
                          {item.count > 1 && ` × ${item.count}`}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm font-bold text-white">
                      ${item.price * item.count}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Footer / CTA */}
              <div className="p-6 pt-4 space-y-4">
                {/* Total */}
                <div className="flex items-center justify-between px-4 py-3 rounded-2xl bg-zinc-800/30 border border-zinc-800/40">
                  <span className="text-sm text-zinc-400 font-medium">
                    Monthly Total
                  </span>
                  <div className="text-right">
                    <span className="text-3xl font-bold bg-gradient-to-r from-white to-zinc-300 bg-clip-text text-transparent">
                      ${totalPrice}
                    </span>
                    <span className="text-xs text-zinc-600 ml-1">/month</span>
                  </div>
                </div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setRentModalOpen(false)}
                  className="group relative flex w-full items-center justify-center gap-2.5 rounded-2xl py-4 text-sm font-bold text-white overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-violet-500 to-cyan-600 rounded-2xl" />
                  <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-violet-500 to-cyan-600 rounded-2xl blur-xl opacity-40 group-hover:opacity-60 transition-opacity" />
                  <div className="relative flex items-center gap-2.5">
                    <CreditCard className="h-5 w-5" />
                    <span className="text-[13px]">Confirm & Checkout</span>
                  </div>
                </motion.button>

                {/* Trust badges */}
                <div className="flex items-center justify-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <Check className="h-3 w-3 text-emerald-500" />
                    <span className="text-[10px] text-zinc-600">Free cancellation</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className="h-3 w-3 text-emerald-500" />
                    <span className="text-[10px] text-zinc-600">No setup fees</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="h-3 w-3 text-violet-400" />
                    <span className="text-[10px] text-zinc-600">Premium quality</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
