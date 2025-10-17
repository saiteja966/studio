import { PlaceHolderImages } from '@/lib/placeholder-images';

const profileImage = PlaceHolderImages.find((img) => img.id === 'profile');

export const portfolioData = {
  name: 'Alex Doe',
  address: 'Mountain View, CA',
  email: 'alex.doe@example.com',
  phone: '+1 234 567 890',
  title: 'Aspiring Software Engineer',
  bio: 'A passionate and driven Computer Science student with a strong foundation in software development, algorithms, and data structures. Eager to apply my skills to solve real-world problems and contribute to innovative projects.',
  profilePicture: profileImage?.imageUrl || 'https://picsum.photos/seed/1/400/400',
  profilePictureHint: profileImage?.imageHint || 'profile portrait',
  socials: {
    linkedin: 'https://linkedin.com/in/alex-doe',
    github: 'https://github.com/alex-doe',
  },
  education: [
    {
      degree: 'Bachelor of Science in Computer Science',
      institution: 'State University',
      period: '2020 - 2024',
      details: 'Relevant coursework: Data Structures, Algorithms, Web Development, Database Systems, Artificial Intelligence.'
    },
  ],
  skills: [
    { name: 'JavaScript', proficiency: 90 },
    { name: 'TypeScript', proficiency: 85 },
    { name: 'React', proficiency: 90 },
    { name: 'Next.js', proficiency: 80 },
    { name: 'Node.js', proficiency: 75 },
    { name: 'Python', proficiency: 70 },
    { name: 'SQL', proficiency: 80 },
    { name: 'Git & GitHub', proficiency: 95 },
  ],
  experience: [
    {
      title: 'Software Engineer Intern',
      company: 'Tech Solutions Inc.',
      period: 'Summer 2023',
      responsibilities: [
        'Developed and maintained features for a customer-facing web application using React and TypeScript.',
        'Collaborated with a team of 5 engineers to deliver high-quality code in an Agile environment.',
        'Wrote unit and integration tests to ensure code quality and reliability.',
      ],
    },
  ],
  achievements: [
    {
      title: 'Dean\'s List',
      description: 'Awarded for academic excellence (GPA 3.8/4.0).',
      year: '2022, 2023',
    },
    {
      title: 'Hackathon Winner - 1st Place',
      description: 'Developed a mobile app for local community engagement within 24 hours.',
      year: '2023',
    },
  ],
  certifications: [
    {
      name: 'Certified JavaScript Developer',
      issuer: 'LearnCode Institute',
      date: '2023',
    },
  ],
};

export type PortfolioData = typeof portfolioData;
