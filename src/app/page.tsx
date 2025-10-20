import Image from 'next/image';
import { Roboto_Slab } from 'next/font/google';
import SkillCard from '@/components/SkillCard';
import Project from '@/components/Project';
import ExperienceCard from '@/components/ExperienceCard';
import {
  Sticker,
  BriefcaseBusiness,
  GraduationCap,
  Wrench,
  Cat,
  MapPin,
} from 'lucide-react';

const font = Roboto_Slab({ subsets: ['latin'] });

export default function Home() {
  return (
    <div
      className={`bg-slate-950/80 min-h-screen flex flex-col md:flex-row md:overflow-hidden ${font.className}`}
    >
      <div className="absolute pointer-events-none inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.4),transparent_70%)]"></div>
      <header className="text-white p-4 md:w-1/4 md:h-screen md:flex md:items-center md:justify-center md:flex-col">
        <div className="backdrop-blur bg-white/10 border border-white/20 rounded-3xl p-4 h-full w-full flex flex-col items-center justify-center">
          <div className="flex justify-center">
            <Image
              src="/portfolio/avatar.jpg"
              alt="Avatar"
              className="rounded-full"
              width={150}
              height={150}
              priority
            />
          </div>
          <div className="flex justify-center text-2xl md:text-3xl font-bold text-center mt-4 md:mt-8">
            Alicia Chen
          </div>
          <div className="flex justify-center text-lg md:text-xl mt-2 text-center md:mt-4">
            Software Engineer
          </div>
          <div className="flex justify-center items-center text-md md:mt-2">
            <MapPin color="white" className="mr-2 w-4 h-4 sm:w-5 sm:h-5" />
            <div>Singapore</div>
          </div>
          <div className="flex justify-center gap-4 mt-2 md:mt-4">
            <a href="https://github.com/aliciacyy" target="_blank">
              <Image
                src="/portfolio/github.png"
                alt="Github"
                className="cursor-pointer"
                width={24}
                height={24}
                priority
              />
            </a>
            <a
              href="https://www.linkedin.com/in/alicia-chenyy/"
              target="_blank"
            >
              <Image
                src="/portfolio/linkedin.png"
                alt="LinkedIn"
                className="cursor-pointer"
                width={24}
                height={24}
                priority
              />
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1 p-4 z-10 pt-8 md:p-8 md:h-screen overflow-auto">
        <h2 className="text-3xl text-white mb-4 font-bold md:mt-4 flex items-center">
          <Sticker color="white" className="mr-2 w-8 h-8 sm:w-10 sm:h-10" />
          Hello World!
        </h2>
        <div className="rounded-lg bg-white/10 border border-white/20 text-white block p-4 mb-4 drop-shadow-md">
          <p>
            A senior software engineer based in Singapore with{' '}
            <span className="font-bold">
              {' '}
              10+ years of full-stack engineering experience{' '}
            </span>
            in designing, developing, and maintaining software, primarily in web
            applications for B2B use cases.
          </p>
          <p>
            Outside of work, I enjoy solving Rubik&apos;s cubes, video games and
            coming up with small, personal coding projects for self-learning.
          </p>
          <p>
            Looking to expand and grow my technical knowledge as well as
            improving on soft skills to further my career path.
          </p>
        </div>

        <h2 className="text-3xl text-white mb-4 font-bold md:mt-6 flex items-center">
          <BriefcaseBusiness
            color="white"
            className="mr-2 w-8 h-8 sm:w-10 sm:h-10"
          />
          Work Experience
        </h2>
        <ExperienceCard
          company="Go Net Zero Pte. Ltd., Singapore (Apr 2024 - Present)"
          title="Senior Software Engineer"
          description="Led key engineering initiatives including a full website migration, multi-tenant SaaS 
          architecture, and AI-assisted emissions data automation that improved scalability and drastically reduced manual workflows."
          img="gnz"
        />
        <ExperienceCard
          company="Neurowyzr, Singapore (Jan 2023 - Apr 2024)"
          title="Senior Software Engineer"
          description="Taking on a more backend-centric role, worked on delivering various
          microservices ranging from customer facing applications to generic
          internal services that can be reused by different services for similar
          use cases."
          img="neurowyzr"
        />
        <ExperienceCard
          company="ViSenze, Singapore (Sep 2018 - Dec 2022)"
          title="Software Engineer"
          description="Full-stack experience working in the application team to deliver new
          features and maintaining support for external facing tools, primarily
          ViSenze Discovery Suite."
          img="visenze"
        />
        <ExperienceCard
          company="Works Applications Singapore Pte. Ltd., Singapore (Oct 2015 - Aug
          2018)"
          title="Software Engineer"
          description="Full-stack software engineer leading a small sub-team to fulfill
          features for our software and providing continuous technical support,
          mainly on HUE - Expense Management."
          img="works"
        />

        <h2 className="text-3xl text-white mb-4 font-bold md:mt-6 flex items-center">
          <GraduationCap
            color="white"
            className="mr-2 w-8 h-8 sm:w-10 sm:h-10"
          />
          Education
        </h2>
        <div className="rounded-lg bg-white/10 border border-white/20 text-white drop-shadow-md block mb-4 md:flex-1 md:basis-4/12">
          <div className="flex">
            <div className="px-4 py-4">
              <Image
                src={`/portfolio/ntu.jpg`}
                alt="NTU"
                className="rounded-md"
                width={50}
                height={50}
                priority
              />
            </div>
            <div>
              <div className="px-4 pt-4 font-bold">
                Nanyang Technological University (2011 - 2015)
              </div>
              <div className="px-4 pt-1 pb-4 italic">
                Bachelor of Engineering (Computer Science)
              </div>
            </div>
          </div>
        </div>

        <h2 className="text-3xl text-white mb-4 font-bold md:mt-6 flex items-center">
          <Wrench color="white" className="mr-2 w-8 h-8 sm:w-10 sm:h-10" />
          Technical Skills
        </h2>
        <div className="md:grid md:grid-cols-3 md:gap-4">
          <SkillCard
            title="Programming Languages"
            skills={[
              'Go',
              'Java',
              'Javascript/Typescript',
              'Scala',
              'Python',
              'C++',
              'C',
              'SQL',
            ]}
          />
          <SkillCard
            title="Web Development"
            skills={[
              'HTML5/CSS3',
              'Angular/AngularJS',
              'Tailwind CSS',
              'React',
              'LESS/SASS',
              'jQuery',
              'Google Closure',
            ]}
          />
          <SkillCard
            title="Database and Others"
            skills={[
              'Git',
              'AWS',
              'Azure',
              'Docker',
              'MongoDB',
              'PostgreSQL',
              'MySQL',
              'DynamoDB',
            ]}
          />
        </div>

        <h2 className="text-3xl text-white mb-4 font-bold md:mt-6 flex items-center">
          <Cat color="white" className="mr-2 w-8 h-8 sm:w-10 sm:h-10" />
          Personal Projects
        </h2>
        <div className="md:grid md:grid-cols-3 md:gap-4">
          <Project
            title="TwoWordy"
            imgPath="/portfolio/twowordy.png"
            link="https://twowordy.com/"
            description="A mobile-responsive web game where players can play with each other online in real-time to guess their opponents' words."
          />
          <Project
            title="AGO"
            imgPath="/portfolio/ago.png"
            link="https://aliciacyy.github.io/games-cafe"
            description="A simple mobile-responsive website designed for an imaginary games cafe company."
          />
        </div>
      </main>
    </div>
  );
}
