import { portfolioData } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap } from 'lucide-react';

export default function EducationSection() {
  return (
    <section id="education" className="w-full">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Education</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {portfolioData.education.map((edu, index) => (
            <div key={index} className="flex gap-4">
              <div className="mt-1 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold">{edu.degree}</h3>
                <p className="text-accent">{edu.institution}</p>
                <p className="text-sm text-muted-foreground">{edu.period}</p>
                <p className="mt-1 text-sm text-muted-foreground">{edu.details}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </section>
  );
}
