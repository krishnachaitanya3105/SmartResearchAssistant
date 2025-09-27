import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Loader2, Send, Lightbulb } from 'lucide-react';

interface ResearchInputProps {
  onSubmit: (question: string) => void;
  isLoading?: boolean;
}

export function ResearchInput({ onSubmit, isLoading = false }: ResearchInputProps) {
  const [question, setQuestion] = useState('');

  const suggestions = [
    "What are the latest trends in artificial intelligence?",
    "How does remote work impact team productivity?",
    "What are the environmental benefits of renewable energy?",
    "How has social media changed marketing strategies?",
  ];

  const handleSubmit = async () => {
    if (!question.trim() || isLoading) return;

    onSubmit(question);
    setQuestion('');
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuestion(suggestion);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        <motion.div 
          className="relative"
          whileFocus={{ scale: 1.01 }}
          transition={{ duration: 0.2 }}
        >
          <Textarea
            placeholder="Ask your research question here... (e.g., 'What are the current trends in sustainable technology?')"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={handleKeyDown}
            className="min-h-[120px] pr-12 resize-none"
            disabled={isLoading}
            maxLength={1000}
          />
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              size="sm"
              className="absolute bottom-3 right-3"
              onClick={handleSubmit}
              disabled={!question.trim() || isLoading}
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </Button>
          </motion.div>
        </motion.div>
        
        <div className="flex justify-between items-center text-sm text-muted-foreground">
          <span>Press Ctrl/Cmd + Enter to submit</span>
          <span className={question.length > 900 ? 'text-orange-500' : ''}>
            {question.length}/1000
          </span>
        </div>
      </div>

      {/* Quick Suggestions */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="bg-muted/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Quick suggestions</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Badge
                    variant="secondary"
                    className="cursor-pointer hover:bg-secondary/80 transition-colors text-xs py-1"
                    onClick={() => handleSuggestionClick(suggestion)}
                  >
                    {suggestion}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}