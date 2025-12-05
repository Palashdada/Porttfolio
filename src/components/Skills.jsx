import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SKILLS from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
        My Skills
      </h2>

      <div className="space-y-12">
        {Object.entries(SKILLS).map(([group, list], idx) => {
          const [ref, inView] = useInView({
            triggerOnce: true,
            threshold: 0.2,
          });

          return (
            <motion.div
              key={group}
              ref={ref}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
            >
              <h3 className="text-2xl font-semibold text-indigo-600 mb-6">
                {group}
              </h3>

              <div className="flex flex-wrap gap-6">
                {list.map((skill, i) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={skill.name}
                      className="flex-1 min-w-[200px] bg-gray-100 p-4 rounded-lg shadow hover:shadow-lg transition-shadow"
                      initial={{ opacity: 0, y: 20 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.8, delay: i * 0.1 }}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        {Icon && <Icon className="text-indigo-600 text-xl" />}
                        <span className="font-medium text-gray-800">
                          {skill.name}
                        </span>
                        <span className="ml-auto text-gray-600 font-mono">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <motion.div
                          className="bg-indigo-600 h-3 rounded-full"
                          initial={{ width: 0 }}
                          animate={
                            inView ? { width: `${skill.level}%` } : { width: 0 }
                          }
                          transition={{ duration: 1.2, ease: "easeOut" }}
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
