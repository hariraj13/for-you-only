import { motion } from "framer-motion";

interface TimelineEvent {
  icon: string;
  label: string;
  desc: string;
  color: string;
}

const events: TimelineEvent[] = [
  {
    icon: "💬",
    label: "First Chat",
    desc: "A simple 'hello' that changed everything. One message sparked a million conversations.",
    color: "hsl(345 85% 58%)",
  },
  {
    icon: "😊",
    label: "First Smile",
    desc: "The moment I saw you smile, I knew my heart was no longer mine to keep.",
    color: "hsl(45 100% 62%)",
  },
  {
    icon: "🌧️",
    label: "First Fight",
    desc: "Even our storms were beautiful. Because every rain brought us closer to the rainbow.",
    color: "hsl(200 70% 60%)",
  },
  {
    icon: "😂",
    label: "First Laugh",
    desc: "The kind of laugh that makes your stomach hurt and your eyes water — pure magic.",
    color: "hsl(30 90% 60%)",
  },
  {
    icon: "🌟",
    label: "Every Day Since",
    desc: "Every single day with you has been a gift I never want to stop unwrapping.",
    color: "hsl(350 80% 75%)",
  },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.25 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export function JourneyTimeline() {
  return (
    <div className="relative max-w-2xl mx-auto px-4">
      {/* Vertical line */}
      <div
        className="absolute left-8 top-0 bottom-0 w-px md:left-1/2"
        style={{ background: "linear-gradient(to bottom, transparent, hsl(345 85% 58% / 0.4), hsl(45 100% 62% / 0.4), transparent)" }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="space-y-10"
      >
        {events.map((event, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            className="relative flex items-start gap-6 md:gap-8"
          >
            {/* Timeline dot */}
            <div className="relative z-10 flex-shrink-0">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center text-2xl glass dot-pulse"
                style={{
                  border: `2px solid ${event.color}44`,
                  boxShadow: `0 0 20px ${event.color}33, 0 0 40px ${event.color}15`,
                }}
              >
                {event.icon}
              </div>
            </div>

            {/* Card */}
            <div
              className="flex-1 glass rounded-2xl p-5 mb-2"
              style={{
                boxShadow: `0 4px 30px ${event.color}15`,
                borderColor: `${event.color}22`,
              }}
            >
              <h3
                className="font-dancing text-xl mb-1"
                style={{ color: event.color }}
              >
                {event.label}
              </h3>
              <p className="font-serif-soft text-muted-foreground text-sm leading-relaxed">
                {event.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
