import React from 'react';
import { Button } from '../../ui/button';
import { CheckCircle2, XCircle } from 'lucide-react';

export interface PathwayState {
  [key: string]: boolean | null;
}

interface DecisionButtonProps {
  questionKey: string;
  question: string;
  yesLabel?: string;
  noLabel?: string;
  pathwayState: PathwayState;
  onDecision: (key: string, value: boolean) => void;
}

export const DecisionButton: React.FC<DecisionButtonProps> = React.memo(({ 
  questionKey, 
  question, 
  yesLabel = "Yes", 
  noLabel = "No",
  pathwayState,
  onDecision
}) => {
  const answer = pathwayState[questionKey];
  
  return (
    <div className="my-4 p-4 bg-slate-50 rounded-lg border-2 border-slate-200">
      <p className="font-medium text-slate-900 mb-3">{question}</p>
      <div className="flex gap-3">
        <Button
          onClick={() => onDecision(questionKey, true)}
          variant={answer === true ? "default" : "outline"}
          className={answer === true ? "bg-teal-600 hover:bg-teal-700" : ""}
        >
          <CheckCircle2 className="w-4 h-4 mr-2" />
          {yesLabel}
        </Button>
        <Button
          onClick={() => onDecision(questionKey, false)}
          variant={answer === false ? "destructive" : "outline"}
        >
          <XCircle className="w-4 h-4 mr-2" />
          {noLabel}
        </Button>
      </div>
    </div>
  );
});

DecisionButton.displayName = 'DecisionButton';
