"use client";

import { Component, ReactNode } from "react";
import { motion } from "framer-motion";
import { RefreshCcw } from "lucide-react";
import { useGeneratorStore } from "@/lib/store";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: { componentStack: string }) {
    console.error("Generator error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }
      return <DefaultErrorFallback onReset={() => this.setState({ hasError: false, error: null })} />;
    }
    return this.props.children;
  }
}

function DefaultErrorFallback({ onReset }: { onReset: () => void }) {
  const reset = useGeneratorStore((state) => state.reset);

  const handleReset = () => {
    reset();
    onReset();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full rounded-xl border border-red-500/40 bg-red-500/10 p-6 text-center"
    >
      <p className="font-mono text-sm font-medium text-red-200">
        Something went wrong rendering your image.
      </p>
      <p className="mt-1 font-mono text-xs text-red-300/80">
        Try a different photo or reset and start over.
      </p>
      <button
        type="button"
        onClick={handleReset}
        className="mt-4 inline-flex items-center gap-2 rounded-full border border-red-400/40 bg-red-500/20 px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-red-200 transition-colors hover:border-red-300 hover:text-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
      >
        <RefreshCcw className="h-4 w-4" />
        Start over
      </button>
    </motion.div>
  );
}
