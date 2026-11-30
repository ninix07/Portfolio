import { motion, Variants } from "framer-motion";
import {
  ANIMATION_DURATION_DEFAULT,
  ANIMATION_DURATION_STAGGER,
  ANIMATION_DURATION_ITEM,
  ANIMATION_EASE,
  VIEWPORT_ONCE,
  VIEWPORT_AMOUNT_DEFAULT,
  VIEWPORT_AMOUNT_STAGGER,
  JOURNEY_STYLES,
  SECTION_TITLE,
  SORTED_TIMELINE_EVENTS,
} from "./constants/ui";
import type { TimelineEvent } from "./constants/timelineEvent";
import { Briefcase, GraduationCap } from "lucide-react";
import ChalkFrame from "./ChalkFrame";
import { RULE_PATH_D } from "./constants/heroConstants";
const JourneySection = () => {
    return (
        <section id="experience" className={JOURNEY_STYLES.section}>
            <div className={JOURNEY_STYLES.container}>
                <motion.div
                    className={JOURNEY_STYLES.titleWrapper}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: VIEWPORT_ONCE, amount: VIEWPORT_AMOUNT_DEFAULT }}
                    transition={{ duration: ANIMATION_DURATION_DEFAULT }}
                >
                    <h2 className={JOURNEY_STYLES.title}>
                        {SECTION_TITLE}
                    </h2>
                    <div className="rule-chalk mx-auto mt-4 w-24">
                        <svg viewBox="0 0 200 10" preserveAspectRatio="none" aria-hidden="true">
                            <path d={RULE_PATH_D} fill="none" stroke="#F4F1E8" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                    </div>
                </motion.div>

                <div className={JOURNEY_STYLES.timelineWrapper}>
                    <div className="relative">
                        {/* Timeline Line */}
                        <div className={JOURNEY_STYLES.timelineLine}></div>
                        
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: VIEWPORT_ONCE, amount: VIEWPORT_AMOUNT_STAGGER }}
                            variants={{ visible: { transition: { staggerChildren: ANIMATION_DURATION_STAGGER } } }}
                        >
                            {SORTED_TIMELINE_EVENTS.map((item, index) => (
                                <TimelineItem key={`${item.type}-${item.title ?? item.degree}-${item.period}`} item={item} isLeft={index % 2 !== 0} />
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

// --- Sub-components ---
interface TimelineItemProps {
    item: TimelineEvent;
    isLeft: boolean;
}

const TimelineItem = ({ item, isLeft }: TimelineItemProps) => {
    const itemVariants: Variants = {
        hidden: { opacity: 0, x: isLeft ? -40 : 40 },
        visible: { 
            opacity: 1, 
            x: 0, 
            transition: { duration: ANIMATION_DURATION_ITEM, ease: ANIMATION_EASE } 
        },
    };
    
    const isExperience = item.type === 'experience';

    return (
        <motion.div className="relative mb-12" variants={itemVariants}>
            <div className={`flex flex-col items-start md:flex-row ${isLeft ? 'md:flex-row-reverse' : ''}`}>
                {/* Content Card */}
                <div className={JOURNEY_STYLES.card.wrapper}>
                    <div className={JOURNEY_STYLES.card.base}>
                        <ChalkFrame />
                        <div className="date-tag" />
                        <p className={`relative ${JOURNEY_STYLES.card.period}`}>{item.period}</p>
                        <h4 className={`relative ${JOURNEY_STYLES.card.title}`}>
                            {isExperience ? item.title : item.degree}
                        </h4>
                        <p className={`relative ${JOURNEY_STYLES.card.subtitle}`}>
                            {isExperience ? item.company : item.institution}
                            {isExperience && item.location && ` · ${item.location}`}
                        </p>
                        {isExperience ? (
                            <ul className={`relative ${JOURNEY_STYLES.card.description}`}>
                                {item.description?.map((desc, i) => <li key={i}>{desc}</li>)}
                            </ul>
                        ) : (
                            <div className="relative">
                                <p className={JOURNEY_STYLES.card.details}>{item.details}</p>
                                <div className={JOURNEY_STYLES.card.cgpa}>
                                    <span className={JOURNEY_STYLES.card.cgpaHighlight}> CGPA: {item.cgpa}</span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                {/* Center Dot */}
                <div className={JOURNEY_STYLES.timelineDot.wrapper}>
                    <div className={JOURNEY_STYLES.timelineDot.circle}>
                        {isExperience
                            ? <Briefcase className={JOURNEY_STYLES.timelineDot.icon} aria-hidden="true" />
                            : <GraduationCap className={JOURNEY_STYLES.timelineDot.icon} aria-hidden="true" />}
                    </div>
                </div>
                <div className="hidden md:block md:w-5/12"></div>
            </div>
        </motion.div>
    );
};

export default JourneySection;