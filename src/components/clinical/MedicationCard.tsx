import React from 'react';
import { Pill } from 'lucide-react';

interface MedicationCardProps {
  name: string;
  dose: string;
  route: string;
  indication: string;
  contraindication?: string;
  type: 'emergency' | 'standard';
}

export function MedicationCard({ 
  name, 
  dose, 
  route, 
  indication, 
  contraindication,
  type 
}: MedicationCardProps) {
  const isEmergency = type === 'emergency';
  
  return (
    <div className={`p-4 rounded-xl border backdrop-blur-sm transition-all ${
      isEmergency 
        ? 'bg-red-500/10 border-red-500/30 hover:bg-red-500/15' 
        : 'bg-amber-500/10 border-amber-500/30 hover:bg-amber-500/15'
    }`}>
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-lg ${
          isEmergency ? 'bg-red-500/20' : 'bg-amber-500/20'
        }`}>
          <Pill className={`w-5 h-5 ${
            isEmergency ? 'text-red-300' : 'text-amber-300'
          }`} />
        </div>
        
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h4 className="font-semibold text-white">{name}</h4>
            {isEmergency && (
              <span className="px-2 py-0.5 text-xs font-medium bg-red-500/30 text-red-200 rounded-full">
                STAT
              </span>
            )}
          </div>
          
          <div className="space-y-1.5 text-sm">
            <div className="flex items-start gap-2">
              <span className="text-gray-400 min-w-[80px]">Dose:</span>
              <span className="text-white font-medium">{dose}</span>
            </div>
            
            <div className="flex items-start gap-2">
              <span className="text-gray-400 min-w-[80px]">Route:</span>
              <span className="text-gray-300">{route}</span>
            </div>
            
            <div className="flex items-start gap-2">
              <span className="text-gray-400 min-w-[80px]">Indication:</span>
              <span className="text-gray-300">{indication}</span>
            </div>
            
            {contraindication && (
              <div className="flex items-start gap-2 mt-2 pt-2 border-t border-gray-700/50">
                <span className="text-red-400 min-w-[80px] font-medium">⚠️ Caution:</span>
                <span className="text-red-300 text-xs">{contraindication}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
