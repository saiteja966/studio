'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Sparkles } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { getAISuggestions } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import type { GeneratePortfolioSuggestionsOutput } from '@/ai/flows/generate-portfolio-suggestions';
import { portfolioData } from '@/lib/data';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const formSchema = z.object({
  name: z.string().min(1, 'Name is required.'),
  address: z.string().min(1, 'Address is required.'),
  educationalInfo: z.string().min(1, 'Educational info is required.'),
  skills: z.string().min(1, 'Skills are required.'),
  workExperience: z.string().min(1, 'Work experience is required.'),
  achievements: z.string().min(1, 'Achievements are required.'),
  certifications: z.string().min(1, 'Certifications are required.'),
});

type FormData = z.infer<typeof formSchema>;

const initialData = {
  name: portfolioData.name,
  address: portfolioData.address,
  educationalInfo: portfolioData.education.map(e => `${e.degree} at ${e.institution} (${e.period})`).join('\n'),
  skills: portfolioData.skills.map(s => `${s.name} (${s.proficiency}%)`).join(', '),
  workExperience: portfolioData.experience.map(e => `${e.title} at ${e.company} (${e.period}): ${e.responsibilities.join(', ')}`).join('\n\n'),
  achievements: portfolioData.achievements.map(a => `${a.title} (${a.year}): ${a.description}`).join('\n'),
  certifications: portfolioData.certifications.map(c => `${c.name} from ${c.issuer} (${c.date})`).join('\n'),
};

export default function AiSuggestionTool() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<GeneratePortfolioSuggestionsOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: initialData,
  });

  const onSubmit = async (values: FormData) => {
    setLoading(true);
    setSuggestions(null);
    const result = await getAISuggestions(values);
    setLoading(false);

    if (result.success) {
      setSuggestions(result.data);
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Sparkles className="mr-2 h-4 w-4" />
          Get AI Suggestions
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-headline">AI Portfolio Assistant</DialogTitle>
          <DialogDescription>
            Review your information and let our AI assistant suggest improvements for your portfolio.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Address</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="educationalInfo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Educational Information</FormLabel>
                    <FormControl>
                      <Textarea {...field} rows={3} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="skills"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Skills</FormLabel>
                    <FormControl>
                      <Textarea {...field} rows={3} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="workExperience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Work Experience</FormLabel>
                    <FormControl>
                      <Textarea {...field} rows={4} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="achievements"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Achievements</FormLabel>
                    <FormControl>
                      <Textarea {...field} rows={3} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="certifications"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Certifications</FormLabel>
                    <FormControl>
                      <Textarea {...field} rows={3} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <DialogFooter>
                <Button type="submit" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" />
                      Generate Suggestions
                    </>
                  )}
                </Button>
              </DialogFooter>
            </form>
          </Form>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Suggestions</h3>
            {loading && (
              <div className="flex items-center justify-center rounded-md border border-dashed p-8">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            )}
            {suggestions && (
              <Accordion type="single" collapsible className="w-full">
                {Object.entries(suggestions).map(([key, value]) => (
                  <AccordionItem value={key} key={key}>
                    <AccordionTrigger>{key.replace('Suggestion', ' Suggestion')}</AccordionTrigger>
                    <AccordionContent className="prose prose-sm dark:prose-invert">
                      <p>{value as string}</p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            )}
            {!loading && !suggestions && (
              <div className="flex flex-col items-center justify-center rounded-md border border-dashed p-8 text-center">
                 <p className="text-sm text-muted-foreground">AI suggestions will appear here.</p>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
