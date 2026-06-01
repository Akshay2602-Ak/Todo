import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Sparkles } from "lucide-react";

const ChatbotButton = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 200, damping: 18 }}
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat" : "Open chat"}
        className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-gradient-primary text-primary-foreground shadow-neon-cyan flex items-center justify-center pulse-glow hover:scale-110 transition-transform"
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X className="h-6 w-6" />
            </motion.span>
          ) : (
            <motion.span key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <MessageSquare className="h-6 w-6" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-24 right-6 z-50 w-[min(360px,calc(100vw-3rem))]"
          >
            <div className="glass neon-border rounded-2xl overflow-hidden shadow-elegant">
              <div className="bg-gradient-primary p-4 flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-background/20 flex items-center justify-center">
                  <Sparkles className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-semibold text-primary-foreground text-sm">AV Assistant</p>
                  <p className="text-[11px] text-primary-foreground/80">Online · usually replies fast</p>
                </div>
              </div>

              <div className="p-4 space-y-3 max-h-72 overflow-y-auto">
                <div className="bg-muted/50 rounded-2xl rounded-tl-sm p-3 text-sm max-w-[85%]">
                  👋 Hi! I'm the AV assistant. Need help with web dev, AI
                  automation, or a custom build?
                </div>
                <div className="bg-muted/50 rounded-2xl rounded-tl-sm p-3 text-sm max-w-[85%]">
                  Tell me about your project and I'll route you to the right
                  founder.
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setOpen(false);
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="p-3 border-t border-border flex gap-2"
              >
                <input
                  type="text"
                  placeholder="Type a message…"
                  className="flex-1 rounded-full bg-input/60 border border-border px-4 py-2 text-sm focus:outline-none focus:border-primary/60"
                />
                <button
                  type="submit"
                  aria-label="Send"
                  className="h-9 w-9 rounded-full bg-gradient-primary text-primary-foreground flex items-center justify-center shadow-neon-cyan"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatbotButton;
