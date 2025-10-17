import Image from 'next/image';
import { portfolioData } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { Card } from '../ui/card';

export default function HeroSection() {
  return (
    <section id="hero" className="w-full">
      <Card className="grid grid-cols-1 items-center gap-8 p-6 md:grid-cols-3 md:p-8">
        <div className="flex justify-center md:col-span-1">
          <div className="relative h-48 w-48 overflow-hidden rounded-full shadow-lg transition-transform duration-300 hover:scale-105">
            <Image
              src={portfolioData.profilePicture}
              alt={portfolioData.name}
              fill
              className="object-cover"
              data-ai-hint={portfolioData.profilePictureHint}
            />
          </div>
        </div>
        <div className="space-y-4 text-center md:col-span-2 md:text-left">
          <h1 className="font-headline text-4xl font-bold tracking-tight lg:text-5xl">
            {portfolioData.name}
          </h1>
          <p className="text-xl text-primary">{portfolioData.title}</p>
          <p className="text-muted-foreground">{portfolioData.bio}</p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2 md:justify-start">
            <a href={`mailto:${portfolioData.email}`}>
              <Button variant="outline" size="sm">
                <Mail className="mr-2 h-4 w-4" />
                Email
              </Button>
            </a>
            <a href={`tel:${portfolioData.phone}`}>
              <Button variant="outline" size="sm">
                <Phone className="mr-2 h-4 w-4" />
                Call
              </Button>
            </a>
            <a
              href={portfolioData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="icon">
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </Button>
            </a>
            <a
              href={portfolioData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="icon">
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </Button>
            </a>
          </div>
        </div>
      </Card>
    </section>
  );
}
