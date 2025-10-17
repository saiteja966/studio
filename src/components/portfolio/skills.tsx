import { portfolioData } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

export default function SkillsSection() {
  return (
    <section id="skills" className="w-full">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Skills</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {portfolioData.skills.map((skill) => (
              <div key={skill.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <Badge variant="secondary">{skill.name}</Badge>
                  <span className="text-sm font-medium text-muted-foreground">
                    {skill.proficiency}%
                  </span>
                </div>
                <Progress value={skill.proficiency} aria-label={`${skill.name} proficiency`} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
