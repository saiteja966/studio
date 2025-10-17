import { portfolioData } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase } from 'lucide-react';

export default function ExperienceSection() {
  return (
    <section id="experience" className="w-full">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Work Experience</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative pl-6 after:absolute after:inset-y-0 after:left-6 after:w-px after:bg-border">
            {portfolioData.experience.map((job, index) => (
              <div key={index} className="relative mb-8 grid grid-cols-1 gap-4 md:grid-cols-[1fr_2fr]">
                <div className="flex items-start">
                   <div className="absolute -left-3 z-10 mt-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Briefcase className="h-4 w-4" />
                  </div>
                  <div className="w-full">
                    <p className="font-medium">{job.title}</p>
                    <p className="text-sm text-accent">{job.company}</p>
                    <p className="text-xs text-muted-foreground">{job.period}</p>
                  </div>
                </div>

                <div className="prose prose-sm max-w-none text-muted-foreground">
                  <ul className="list-disc pl-5">
                    {job.responsibilities.map((resp, i) => (
                      <li key={i}>{resp}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
