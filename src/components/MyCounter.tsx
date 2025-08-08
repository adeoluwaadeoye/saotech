'use client';

import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { motion } from 'framer-motion';
import {
  Building2,
  HardHat,
  Hammer,
  Trophy,
} from 'lucide-react';

export type CounterItem = {
  end: number;
  label: string;
  icon?: React.ReactNode;
  description?: string;
};

type MyCounterProps = {
  title?: string;
  description?: string;
  counters?: CounterItem[];
};

const defaultCounters: CounterItem[] = [
  {
    end: 100,
    label: 'Completed Projects',
    icon: <Building2 className="w-6 h-6 text-blue-600" />,
    description: 'Successfully delivered across diverse sectors with precision and quality.',
  },
  {
    end: 25,
    label: 'Ongoing Sites',
    icon: <HardHat className="w-6 h-6 text-blue-600" />,
    description: 'Live construction sites actively managed by our expert teams.',
  },
  {
    end: 50,
    label: 'Residential Builds',
    icon: <Hammer className="w-6 h-6 text-blue-600" />,
    description: 'Custom-designed residential projects crafted for modern living.',
  },
  {
    end: 15,
    label: 'Industry Awards',
    icon: <Trophy className="w-6 h-6 text-blue-600" />,
    description: 'Recognized excellence in safety, quality, and innovation.',
  },
];

export default function MyCounter({
  title = 'Our Performance at a Glance',
  description = 'We’ve delivered consistent results in construction, across residential, commercial, and industrial sectors.',
  counters = defaultCounters,
}: MyCounterProps) {
  const { ref, inView } = useInView({ triggerOnce: true });

  return (
    <section className="w-full bg-[#E0F7FA] py-16 px-6 rounded-xl shadow-inner">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-black mb-4"
        >
          {title}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-gray-700 max-w-2xl mx-auto"
        >
          {description}
        </motion.p>
      </div>

      <motion.div
        ref={ref}
        initial="hidden"
        whileInView="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.2,
            },
          },
        }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-center max-w-6xl mx-auto"
      >
        {counters.map((item, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            className="flex flex-col items-center text-center justify-start p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 h-full"
          >
            <div className="mb-3">{item.icon}</div>
            <h3 className="text-4xl font-extrabold text-black tracking-tight">
              {inView && <CountUp end={item.end} duration={2} />}+
            </h3>
            <p className="mt-1 text-sm font-semibold text-gray-800 uppercase tracking-wide">
              {item.label}
            </p>
            {item.description && (
              <p className="text-sm text-gray-600 mt-2">{item.description}</p>
            )}
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
