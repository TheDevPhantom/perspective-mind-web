import StudentReport from '@/components/Dashboard/StudentReport';
import Image from 'next/image';
import { HiOutlineTrendingDown } from 'react-icons/hi';
import { HiArrowDown } from 'react-icons/hi2';
import { LuBrain, LuUsers } from 'react-icons/lu';

export default function Home() {
  return (
    <div className=''>
      <nav className='fixed top-0 left-0 w-full p-2 flex justify-center items-center bg-white backdrop-blur-sm border-b border-border z-10'>
        <div className='w-screen max-w-10/12 flex justify-between items-center'>
          <Image
            src='/logo-wide.svg'
            alt='Perspective Minds Logo'
            width={170}
            height={40}
            className='object-contain'
          />
          <div className='flex gap-4'>
            <button className='px-6 py-3 rounded-full bg-primary text-white font-medium text-center hover:bg-primary/90 transition'>
              Join Beta
            </button>
          </div>
        </div>
      </nav>
      <main className='flex flex-col gap-[32px] pt-30 items-center h-screen overflow-hidden relative text-center bg-dark-bg text-white -z-20'>
        <div className='dot-grid'></div>
        <div className='absolute left-1/12 bg-radial to-70% from- to-transparent h-1/2 aspect-square -z-10 opacity-10 animate-pulse' />
        <div className='inline-flex gap-1 items-center px-4 py-2 rounded-full bg-gradient-to-r from-primary/20 to-blue-500/20 border border-primary/40 backdrop-blur-sm'>
          <span className='w-2 h-2 mr-2 rounded-full bg-primary animate-pulse' />
          <p className='font-bold text-sm'>Closed Beta</p>
        </div>
        <h1 className='text-4xl sm:text-6xl font-semibold text-center'>
          Redefining Academic Integrity
          <br />
          <span className='gradient-text'>in the Age of AI</span>
        </h1>
        <p className='text-lg text-center max-w-[600px]'>
          Empowering education institutions with{' '}
          <span className='text-cyan-500 font-semibold'>
            Two-Factor Knowledge Validation
          </span>{' '}
          to ensure genuine learning.
        </p>
        <a
          href='https://perspective-minds.com'
          target='_blank'
          rel='noreferrer'
          className='px-6 py-3 rounded-full bg-primary text-white font-medium text-center hover:bg-primary/90 transition'
        >
          Request Beta Access
        </a>
        <StudentReport />
        <div className='absolute bg-radial to-75% from-primary to-transparent text-foreground h-screen w-screen -z-10 translate-y-1/2 animate-fade-in'></div>
        <div className='absolute z-50 bottom-10 animate-bounce text-xl text-white opacity-70 backdrop-blur-sm w-10 h-10 flex justify-center items-center rounded-full bg-gradient-to-b from-white/20 to-white/10 border border-white/30'>
          <HiArrowDown />
        </div>
      </main>
      <div className='flex flex-col md:flex-row py-20 px-4 md:w-9/12 mx-auto'>
        <div className='flex-1 width-1/2 flex flex-col gap-6 text-left text-lg'>
          <h2 className='text-4xl md:text-5xl font-medium'>
            Are your students performing misconduct with{' '}
            <span className='linear-text bg-clip-text text-transparent bg-gradient-to-r from-red-700 to-orange-500'>
              ChatGPT?
            </span>
          </h2>
          <p>
            With AI tools like ChatGPT widely available, education institutions
            are struggling to maintain academic integrity. AI Plagiarism
            detection tools alone are losing the battle and are unreliable,
            leaving educators overwhelmed and students unaccountable.
          </p>
          <div className='p-8 bg-gradient-to-r from-red-700/10 to-orange-500/10 rounded-2xl border border-red-700/20 flex gap-8'>
            <div className='h-12 aspect-square flex justify-center items-center rounded-full bg-gradient-to-r from-red-700 to-orange-500'>
              <HiOutlineTrendingDown className='text-white w-6 h-6' />
            </div>
            <div>
              <h3 className='linear-text bg-clip-text text-transparent bg-gradient-to-r from-red-700 to-orange-500 font-semibold text-2xl'>
                {'>'}70%
              </h3>
              <p>
                of educators report difficulty handling AI-generated assignments
                from students.
              </p>
            </div>
          </div>
          <div className='flex gap-4 bg-white p-6 rounded-2xl'>
            <span className='pt-1'>
              <LuBrain className='text-primary' />
            </span>
            <p>
              How can education institutions ensure students are learning with
              integrity?
            </p>
          </div>
          <div className='flex gap-4 bg-white p-6 rounded-2xl'>
            <span className='pt-1'>
              <LuUsers className='text-primary' />
            </span>
            <p>
              How can education institutions embrace and adapt to the AI
              revolution?
            </p>
          </div>
        </div>
        <div className='flex-1 width-1/2 flex justify-center items-center'>
          <img src='https://placehold.co/500x600' />
        </div>
      </div>
      <div className='flex flex-col py-20 px-4 gap-8 md:w-9/12 mx-auto align-middle'>
        <h2 className='text-4xl sm:text-5xl font-semibold text-center'>
          AI in Education:
          <br />
          <span className='gradient-text'>By the Numbers</span>
        </h2>
        <div className='flex flex-col md:flex-row gap-4'>
          <div className='flex-1 bg-white p-6 rounded-2xl hover:shadow-xl transition'></div>
          <div className='flex-1 bg-white p-6 rounded-2xl hover:shadow-xl transition'></div>
          <div className='flex-1 bg-white p-6 rounded-2xl hover:shadow-xl transition'></div>
          <div className='flex-1 bg-white p-6 rounded-2xl hover:shadow-xl transition'></div>
        </div>
      </div>
    </div>
  );
}
