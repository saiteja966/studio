import { portfolioData } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, Trophy } from 'lucide-react';

export default function AchievementsSection() {
  return (
    <section id="achievements" className="w-full">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Achievements & Certifications</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="mb-4 flex items-center gap-2 text-xl font-semibold">
              <Trophy className="text-primary" />
              Achievements
            </h3>
            <div className="space-y-4">
              {portfolioData.achievements.map((ach, index) => (
                <div key={index} className="flex gap-4">
                  <div className="mt-1 text-accent">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium">{ach.title}</p>
                    <p className="text-sm text-muted-foreground">{ach.description} ({ach.year})</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="mb-4 flex items-center gap-2 text-xl font-semibold">
              <Trophy className="text-primary" />
              Certifications
            </h3>
            <div className="space-y-4">
              {portfolioData.certifications.map((cert, index) => (
                <div key={index} className="flex gap-4">
                 <div className="mt-1 text-accent">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium">{cert.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {cert.issuer} - {cert.date}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
