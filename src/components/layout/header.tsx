import { NotebookText } from 'lucide-react';
import AiSuggestionTool from '../portfolio/ai-suggestion-tool';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-5xl items-center justify-between">
        <div className="flex items-center gap-2">
          <NotebookText className="h-6 w-6 text-primary" />
          <h1 className="font-headline text-xl font-bold">My Portfolio Pal</h1>
        </div>
        <AiSuggestionTool />
      </div>
    </header>
  );
}
