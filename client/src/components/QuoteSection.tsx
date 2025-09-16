import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';

interface Quote {
  content: string;
  author: string;
}

export default function QuoteSection() {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDailyQuote = async () => {
      const today = new Date().toDateString();
      const cachedQuote = localStorage.getItem('dailyQuote');
      const cacheDate = localStorage.getItem('quoteDate');

      if (cachedQuote && cacheDate === today) {
        setQuote(JSON.parse(cachedQuote));
        setIsLoading(false);
        return;
      }

      try {
        const response = await fetch('https://api.quotable.io/random?minLength=50&maxLength=150');
        const data = await response.json();
        
        const newQuote = {
          content: data.content,
          author: data.author
        };

        setQuote(newQuote);
        localStorage.setItem('dailyQuote', JSON.stringify(newQuote));
        localStorage.setItem('quoteDate', today);
      } catch (error) {
        console.error('Failed to fetch quote:', error);
        setQuote({
          content: "The way to get started is to quit talking and begin doing.",
          author: "Walt Disney"
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchDailyQuote();
  }, []);

  if (isLoading) {
    return (
      <Card className="p-6 mb-6 text-center" data-testid="quote-loading">
        <div className="animate-pulse">
          <div className="h-4 bg-muted rounded w-3/4 mx-auto mb-2"></div>
          <div className="h-4 bg-muted rounded w-1/2 mx-auto"></div>
        </div>
      </Card>
    );
  }

  if (!quote) return null;

  return (
    <Card className="p-6 mb-6 text-center bg-accent/20" data-testid="quote-section">
      <blockquote className="text-lg italic mb-3" data-testid="quote-text">
        "{quote.content}"
      </blockquote>
      <cite className="text-muted-foreground font-medium" data-testid="quote-author">
        — {quote.author}
      </cite>
    </Card>
  );
}