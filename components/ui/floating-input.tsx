import { useState, InputHTMLAttributes } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface FloatingInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: LucideIcon;
  error?: string;
  success?: boolean;
}

export function FloatingInput({ 
  label, 
  icon: Icon, 
  error, 
  success,
  className = '',
  ...props 
}: FloatingInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setHasValue(e.target.value.length > 0);
    props.onChange?.(e);
  };

  const isFloating = isFocused || hasValue || props.placeholder;

  return (
    <div className="relative">
      <div className={`relative transition-all duration-300 ${
        isFocused 
          ? 'ring-2 ring-teal-500/50 shadow-md shadow-teal-500/10' 
          : error 
          ? 'ring-2 ring-red-400/50' 
          : success 
          ? 'ring-2 ring-green-400/50' 
          : 'ring-1 ring-gray-300'
      } rounded-lg bg-white`}>
        {Icon && (
          <motion.div 
            className={`absolute left-3 top-1/2 -translate-y-1/2 transition-colors duration-300 z-10 ${
              isFocused ? 'text-teal-600' : error ? 'text-red-500' : success ? 'text-green-500' : 'text-gray-400'
            }`}
            animate={{ scale: isFocused ? 1.05 : 1 }}
            transition={{ duration: 0.2 }}
          >
            <Icon className="size-5" />
          </motion.div>
        )}
        
        <input
          {...props}
          className={`w-full ${Icon ? 'pl-11' : 'pl-4'} pr-4 py-3.5 bg-transparent rounded-lg outline-none transition-all duration-300 text-gray-900 placeholder:text-gray-400 ${className}`}
          onFocus={(e) => {
            setIsFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            props.onBlur?.(e);
          }}
          onChange={handleChange}
        />
        
        <motion.label
          className={`absolute ${Icon ? 'left-11' : 'left-4'} pointer-events-none transition-all duration-300 bg-white px-1 ${
            isFocused ? 'text-teal-600' : error ? 'text-red-500' : success ? 'text-green-500' : 'text-gray-600'
          }`}
          animate={{
            top: isFloating ? '-0.5rem' : '50%',
            y: isFloating ? 0 : '-50%',
            fontSize: isFloating ? '0.75rem' : '0.875rem',
            fontWeight: isFloating ? 500 : 400,
          }}
          transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
        >
          {label}
        </motion.label>
      </div>
      
      <AnimatePresence mode="wait">
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            transition={{ duration: 0.2 }}
            className="text-xs text-red-600 mt-1.5 ml-1"
          >
            {error}
          </motion.p>
        )}
        {success && !error && (
          <motion.p
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            transition={{ duration: 0.2 }}
            className="text-xs text-green-600 mt-1.5 ml-1 flex items-center gap-1"
          >
            <svg className="size-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            Looks good
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}