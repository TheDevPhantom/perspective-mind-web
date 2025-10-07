'use client';

import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer
} from 'recharts';

const StudentReport = () => {
  return (
    <div className='bg-slate-900/10 backdrop-blur border border-white/10 rounded-2xl shadow-2xl w-11/12 sm:w-8/12 animate-fade-up '>
      <div className='flex items-center gap-2 p-4 bg-slate-800/50 border-b border-white/10'>
        <div className='flex gap-2'>
          <div className='w-3 h-3 bg-red-500 rounded-full'></div>
          <div className='w-3 h-3 bg-yellow-500 rounded-full'></div>
          <div className='w-3 h-3 bg-green-500 rounded-full'></div>
        </div>
        <div className='flex-1 ml-4'>
          <div className='bg-slate-700/50 rounded-lg px-4 py-1 text-white/60 text-sm text-left overflow-ellipsis'>
            app.perspectiveminds.ai/reporting
          </div>
        </div>
      </div>
      <div className='p-6 text-left text-white/80 space-y-6'>
        {/* Report Header */}
        <div className='flex flex-col lg:flex-row gap-6'>
          {/* Student Overview */}
          <div className='flex-1 space-y-4'>
            {/* Student Info */}
            <div className='flex items-center gap-4 p-4 bg-slate-800/30 rounded-xl border border-white/5'>
              <div className='w-16 h-16 bg-gradient-to-br from-blue-500 to-primary rounded-full flex items-center justify-center text-white font-bold text-xl'>
                BL
              </div>
              <div>
                <h3 className='text-xl font-bold text-white'>Bruce Liu</h3>
                <p className='text-white/60'>bruce.liu@university.edu</p>
              </div>
            </div>

            {/* Exam Details */}
            <div className='grid grid-cols-2 gap-4'>
              <div className='p-4 bg-slate-800/30 rounded-xl border border-white/5'>
                <p className='text-white/60 text-sm'>Date</p>
                <p className='text-white font-semibold'>
                  {new Date().toISOString().split('T')[0]}
                </p>
              </div>
              <div className='p-4 bg-slate-800/30 rounded-xl border border-white/5'>
                <p className='text-white/60 text-sm'>Duration</p>
                <p className='text-white font-semibold'>19 minutes</p>
              </div>
            </div>

            {/* Summary */}
            <div className='p-4 bg-slate-800/30 rounded-xl border border-white/5'>
              <p className='text-white/60 text-sm mb-2'>Summary</p>
              <div className='space-y-2'>
                <span className='inline-block px-3 py-1 bg-green-500/20 text-green-400 border border-green-500/30 rounded-full text-sm font-medium'>
                  PASS
                </span>
                <p className='text-white/80 text-sm'>
                  Student maintained good presence during the exam, passed voice
                  verification checks, achieved a satisfactory understanding of
                  the assignment, and showed no signs of AI assistance.
                </p>
              </div>
            </div>
          </div>

          {/* Radar Chart Placeholder */}
          <div className='lg:w-96 p-6 bg-slate-800/30 rounded-xl border border-white/5 flex items-center justify-center'>
            <ResponsiveContainer>
              <RadarChart
                data={[
                  {
                    level: 'Remembering',
                    score: 80
                  },
                  {
                    level: 'Understanding',
                    score: 75
                  },
                  {
                    level: 'Applying',
                    score: 70
                  },
                  {
                    level: 'Analyzing',
                    score: 65
                  },
                  {
                    level: 'Evaluating',
                    score: 60
                  },
                  {
                    level: 'Creating',
                    score: 55
                  }
                ]}
                cx='50%'
                cy='50%'
                outerRadius='80%'
              >
                <PolarGrid stroke='#ffffff20' />
                <PolarAngleAxis
                  dataKey='level'
                  tick={{ fontSize: 10, fill: '#fff', opacity: 0.7 }}
                  tickLine={false}
                />
                <PolarRadiusAxis
                  domain={[0, 100]}
                  tick={{ fontSize: 10 }}
                  stroke='#ffffff60'
                />
                <Radar
                  name={'Student'}
                  fill='#035668'
                  stroke='#035668'
                  dataKey='score'
                  fillOpacity={0.6}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Exam Verdicts */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
          <div className='p-4 bg-slate-800/30 rounded-xl border border-white/5'>
            <div className='flex items-center gap-2 mb-3'>
              <div className='w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center'>
                <span className='text-blue-400 text-lg'>📹</span>
              </div>
              <p className='text-white/80 font-medium'>Video Presence</p>
            </div>
            <h3 className='text-2xl font-bold text-white mb-1'>85%</h3>
            <p className='text-white/60 text-xs'>Student visibility rate</p>
          </div>

          <div className='p-4 bg-slate-800/30 rounded-xl border border-white/5'>
            <div className='flex items-center gap-2 mb-3'>
              <div className='w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center'>
                <span className='text-green-400 text-lg'>🎤</span>
              </div>
              <p className='text-white/80 font-medium'>Voice Verification</p>
            </div>
            <h3 className='text-2xl font-bold text-white mb-1'>8/10</h3>
            <p className='text-white/60 text-xs'>Voice checks passed</p>
          </div>

          <div className='p-4 bg-slate-800/30 rounded-xl border border-white/5'>
            <div className='flex items-center gap-2 mb-3'>
              <div className='w-8 h-8 bg-yellow-500/20 rounded-lg flex items-center justify-center'>
                <span className='text-yellow-400 text-lg'>💡</span>
              </div>
              <p className='text-white/80 font-medium'>Understanding</p>
            </div>
            <h3 className='text-2xl font-bold text-white mb-1'>78%</h3>
            <p className='text-white/60 text-xs'>Overall comprehension</p>
          </div>

          <div className='p-4 bg-slate-800/30 rounded-xl border border-white/5'>
            <div className='flex items-center gap-2 mb-3'>
              <div className='w-8 h-8 bg-red-500/20 rounded-lg flex items-center justify-center'>
                <span className='text-red-400 text-lg'>🤖</span>
              </div>
              <p className='text-white/80 font-medium'>AI Detection</p>
            </div>
            <h3 className='text-2xl font-bold text-white mb-1'>0/12</h3>
            <p className='text-white/60 text-xs'>AI usage detected (0.0%)</p>
          </div>
        </div>

        {/* Similarity Chart */}
        <div className='p-6 bg-slate-800/30 rounded-xl border border-white/5'>
          <h3 className='text-xl font-bold text-white mb-4'>
            Similarity Report
          </h3>
          <div className='h-64 border-2 border-dashed border-white/20 rounded-lg flex items-center justify-center'>
            <span className='text-white/40'>Voice Similarity Chart</span>
          </div>
        </div>

        {/* Questions Section */}
        <div>
          <h3 className='text-xl font-bold text-white mb-4'>
            Questions & Answers
          </h3>
          <div className='space-y-4'>
            {/* Question 1 */}
            <div className='p-4 bg-slate-800/30 rounded-xl border border-white/5'>
              <div className='flex items-center justify-between mb-3'>
                <span className='text-sm font-medium text-white/80'>
                  Question 1
                </span>
                <div className='flex gap-2'>
                  <span className='px-2 py-1 bg-green-500/20 text-green-400 border border-green-500/30 rounded text-xs'>
                    85% Similarity
                  </span>
                  <span className='px-2 py-1 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded text-xs'>
                    Voice Match ✓
                  </span>
                </div>
              </div>
              <p className='text-white/70 text-sm mb-2'>
                "Explain the concept of recursion in programming."
              </p>
              <p className='text-white/60 text-xs'>
                Student provided a comprehensive answer covering base cases,
                recursive calls, and practical examples.
              </p>
            </div>

            {/* Question 2 */}
            <div className='p-4 bg-slate-800/30 rounded-xl border border-white/5'>
              <div className='flex items-center justify-between mb-3'>
                <span className='text-sm font-medium text-white/80'>
                  Question 2
                </span>
                <div className='flex gap-2'>
                  <span className='px-2 py-1 bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 rounded text-xs'>
                    72% Similarity
                  </span>
                  <span className='px-2 py-1 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded text-xs'>
                    Voice Match ✓
                  </span>
                </div>
              </div>
              <p className='text-white/70 text-sm mb-2'>
                "What are the advantages of object-oriented programming?"
              </p>
              <p className='text-white/60 text-xs'>
                Good understanding demonstrated with examples of encapsulation
                and inheritance.
              </p>
            </div>

            {/* Question 3 */}
            <div className='p-4 bg-slate-800/30 rounded-xl border border-white/5'>
              <div className='flex items-center justify-between mb-3'>
                <span className='text-sm font-medium text-white/80'>
                  Question 3
                </span>
                <div className='flex gap-2'>
                  <span className='px-2 py-1 bg-green-500/20 text-green-400 border border-green-500/30 rounded text-xs'>
                    91% Similarity
                  </span>
                  <span className='px-2 py-1 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded text-xs'>
                    Voice Match ✓
                  </span>
                </div>
              </div>
              <p className='text-white/70 text-sm mb-2'>
                "Describe the difference between SQL and NoSQL databases."
              </p>
              <p className='text-white/60 text-xs'>
                Excellent explanation with specific examples and use cases for
                both database types.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentReport;
