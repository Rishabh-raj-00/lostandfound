import { motion } from "framer-motion";

export default function TestComponent() {
  return (
    <div className="p-8 space-y-6">
      <h1 className="text-3xl font-bold gradient-text">CSS Test Component</h1>
      
      {/* Test basic Tailwind classes */}
      <div className="space-y-4">
        <div className="p-4 bg-blue-500 text-white rounded-lg">
          Basic Tailwind Classes Working ✅
        </div>
        
        <div className="p-4 bg-red-500 text-white rounded-lg">
          Another Basic Test ✅
        </div>
      </div>
      
      {/* Test custom glass classes */}
      <div className="space-y-4">
        <div className="glass-card p-6">
          <h3 className="text-xl font-semibold mb-2">Glass Card Test</h3>
          <p>This should have a glassmorphism effect with backdrop blur.</p>
        </div>
        
        <button className="glass-button">
          Glass Button Test
        </button>
        
        <input 
          type="text" 
          placeholder="Glass Input Test" 
          className="glass-input w-full"
        />
      </div>
      
      {/* Test animations */}
      <div className="space-y-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-green-500 text-white rounded-lg"
        >
          Framer Motion Animation ✅
        </motion.div>
        
        <div className="p-4 bg-purple-500 text-white rounded-lg floating">
          CSS Float Animation ✅
        </div>
        
        <div className="p-4 bg-orange-500 text-white rounded-lg animate-glow">
          CSS Glow Animation ✅
        </div>
      </div>
      
      {/* Test dark mode */}
      <div className="space-y-4">
        <div className="p-4 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg">
          Dark Mode Test - This should change colors in dark mode
        </div>
      </div>
      
      {/* Test gradients */}
      <div className="space-y-4">
        <h2 className="gradient-text text-2xl font-bold">
          Gradient Text Test
        </h2>
        
        <div className="p-6 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-lg">
          Gradient Background Test
        </div>
      </div>
    </div>
  );
}
