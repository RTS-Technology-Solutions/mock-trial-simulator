
import React from 'react';

interface ResultsDisplayProps {
  argumentsText: string;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ argumentsText }) => {
  // Enhanced splitting to handle more flexible "Count" lines
  const sections = argumentsText.split(/(Count [^:\n]+:[^\n]*\n?)/i).filter(Boolean);
  
  const formattedSections = sections.map((section, index) => {
    if (section.match(/Count [^:\n]+:[^\n]*\n?/i)) {
      // This is a "Count" line, make it bold and add margin
      return (
        <h3 key={index} className="text-lg font-semibold text-slate-700 mt-4 mb-2">
          {section.trim()}
        </h3>
      );
    } else {
      // This is the content under a "Count"
      // Split by lines, then look for argument types to style them
      const lines = section.trim().split('\n');
      return (
        <div key={index} className="space-y-1">
          {lines.map((line, lineIndex) => {
            const trimmedLine = line.trim();
            let lineStyle = "text-slate-600"; // Default style
            if (trimmedLine.match(/^(Plaintiff|Defendant)'s Initial Argument:/i)) {
              lineStyle = "text-sky-700 font-medium";
            } else if (trimmedLine.match(/^(Opposing Party|Plaintiff|Defendant)'s Potential Counter-Argument:/i)) {
              lineStyle = "text-amber-700 font-medium";
            } else if (trimmedLine.match(/^(Plaintiff|Defendant)'s Potential Rebuttal:/i)) {
              lineStyle = "text-green-700 font-medium";
            }
            // Add indentation for sub-points if line starts with specific markers (e.g., "- ", "* ")
            const isSubPoint = trimmedLine.startsWith('- ') || trimmedLine.startsWith('* ');
            const content = isSubPoint ? trimmedLine.substring(2) : trimmedLine;
            
            return (
              <p key={lineIndex} className={`${lineStyle} ${isSubPoint ? 'ml-4' : ''} whitespace-pre-wrap break-words`}>
                {isSubPoint && <span className="mr-1">{trimmedLine.substring(0,2)}</span>}
                {content}
              </p>
            );
          })}
        </div>
      );
    }
  });

  return (
    <div className="prose prose-slate max-w-none bg-slate-50 p-4 rounded-md border border-slate-200">
      {formattedSections.length > 0 ? formattedSections : <p className="whitespace-pre-wrap break-words text-slate-600">{argumentsText}</p>}
    </div>
  );
};

export default ResultsDisplay;
