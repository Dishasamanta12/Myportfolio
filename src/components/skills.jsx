import { useEffect, useRef } from "react";
import { FaChartBar } from "react-icons/fa";

import {
  Monitor,
  Server,
  Database,
  Globe,
  BarChart3,
} from "lucide-react";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaJava,
  FaPython,
} from "react-icons/fa";

import {
  SiExpress,
  SiMysql,
  SiCplusplus,
  SiPandas,
  SiNumpy,
} from "react-icons/si";

import { TbChartHistogram } from "react-icons/tb";

const SKILL_CATEGORIES = [
  {
    category: "Frontend",
    icon: Monitor,

    skills: [
      {
        name: "HTML",
        icon: <FaHtml5 />,
        percent: 95,
      },
      {
        name: "CSS",
        icon: <FaCss3Alt />,
        percent: 92,
      },
      {
        name: "JavaScript",
        icon: <FaJs />,
        percent: 90,
      },
      {
        name: "React",
        icon: <FaReact />,
        percent: 88,
      },
    ],
  },

  {
    category: "Backend",
    icon: Server,

    skills: [
      {
        name: "Node.js",
        icon: <FaNodeJs />,
        percent: 85,
      },
      {
        name: "Express.js",
        icon: <SiExpress />,
        percent: 82,
      },
    ],
  },

  {
    category: "Database & Tools",
    icon: Database,

    skills: [
      {
        name: "MySQL",
        icon: <SiMysql />,
        percent: 84,
      },
      {
        name: "Git",
        icon: <FaGitAlt />,
        percent: 90,
      },
      {
        name: "GitHub",
        icon: <FaGithub />,
        percent: 90,
      },
    ],
  },

  {
    category: "Languages",
    icon: Globe,

    skills: [
      {
        name: "C++",
        icon: <SiCplusplus />,
        percent: 82,
      },
      {
        name: "Java",
        icon: <FaJava />,
        percent: 78,
      },
      {
        name: "Python",
        icon: <FaPython />,
        percent: 85,
      },
    ],
  },

  {
    category: "Data Analytics",
    icon: BarChart3,

    skills: [
      {
        name: "SQL",
        icon: <SiMysql />,
        percent: 82,
      },
      {
        name: "Excel",
        icon: <TbChartHistogram />,
        percent: 90,
      },
      {
        name: "Power BI",
        icon: <FaChartBar />,
        percent: 78,
      },
      {
        name: "Pandas",
        icon: <SiPandas />,
        percent: 80,
      },
      {
        name: "NumPy",
        icon: <SiNumpy />,
        percent: 80,
      },
      {
        name: "Matplotlib",
        icon: <TbChartHistogram />,
        percent: 75,
      },
    ],
  },
];
const TECH_ICONS = [
  {
    name: "React",
    color: "#61DAFB",
  },
  {
    name: "Node.js",
    color: "#68A063",
  },
  {
    name: "JavaScript",
    color: "#F7DF1E",
  },
  {
    name: "MySQL",
    color: "#00758F",
  },
  {
    name: "Git",
    color: "#F05032",
  },
  {
    name: "GitHub",
    color: "#ffffff",
  },
  {
    name: "Python",
    color: "#3572A5",
  },
  {
    name: "Power BI",
    color: "#F2C811",
  },
];

export default function Skills() {
  const sectionRef = useRef(null);

  /* ── Scroll Reveal + Progress Bar Animation ── */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) { 
            entry.target.classList.add("revealed"); 
            
            const bars = 
             entry.target.querySelectorAll( 
                ".skills__bar-fill" 
            ); 
            
            bars.forEach((bar) => { 
                const target = 
                 bar.getAttribute("data-width"); 
                 
                 setTimeout(() => { 
                    bar.style.width = target + "%"; 
                }, 200); 
            }); 
        }
        });
      },
      {
        threshold: 0.15,
      }
    );

    const elements =
      sectionRef.current?.querySelectorAll(".reveal");

    elements?.forEach((el) =>
      observer.observe(el)
    );

    return () => observer.disconnect();
  }, []);

  return ( <section
  id="skills"
  className="skills section"
  ref={sectionRef}
>
  <div className="container">

    {/* ── Section Header ── */}
    <div className="section__header reveal">
      <p className="section__tag">
        What I Know
      </p>

      <h2 className="section__title">
        My{" "}
        <span className="text-accent">
          Skills
        </span>
      </h2>

      <div className="section__divider" />
    </div>

    {/* ── Skill Categories ── */}
    <div className="skills__grid">
      {SKILL_CATEGORIES.map((cat, ci) => (
        <div
          key={cat.category}
          className={`skills__category glass-card reveal reveal--up delay-${
            ci + 1
          }`}
        >
          <h3 className="skills__category-title">
            <span className="skills__category-icon">
              <cat.icon
                size={20}
                strokeWidth={2.2}
              />
            </span>

            {cat.category}
          </h3>

          <div className="skills__list">
            {cat.skills.map((skill, si) => (
              <div
                className="skills__item"
                key={skill.name}
              >
                <div className="skills__item-header">
                  <span className="skills__item-icon">
                    {skill.icon}
                  </span>

                  <span className="skills__item-name">
                    {skill.name}
                  </span>
                </div>

                <div className="skills__bar-track">
                  <div
                    className="skills__bar-fill"
                    data-width={skill.percent}
                    style={{
                      width: "0%",
                      transitionDelay: `${si * 0.1}s`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>

    {/* ── Tech Icon Badges ── */}
    <div className="skills__badges reveal reveal--up delay-4">
      <p className="skills__badges-label">
        Technologies I work with
      </p>

      <div className="skills__badges-row">
        {TECH_ICONS.map((tech) => (
          <div
            className="skills__badge glass-card"
            key={tech.name}
          >
            <span
              className="skills__badge-dot"
              style={{
                background: tech.color,
              }}
            />

            <span className="skills__badge-name">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </div>
      </div>
</section>
  );
}