import React from 'react'
import { FiZap } from 'react-icons/fi'

const baseClasses =
  'inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-[0.7rem] tracking-[0.18em] uppercase transition-colors'

function SkillsNavItem({ active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${baseClasses} ${
        active ? 'text-sky-300' : 'text-white hover:text-sky-300'
      }`}
    >
      <FiZap className="text-sm" />
      <span>Skills</span>
    </button>
  )
}

export default SkillsNavItem
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGitAlt, FaGithub } from 'react-icons/fa';
import { SiMongodb, SiFirebase } from 'react-icons/si';

const Skills = () => {
  return (
    <div className="skills-container">
      <FaHtml5 size={50} color="#E34F26" />
      <FaCss3Alt size={50} color="#1572B6" />
      <FaJs size={50} color="#F7DF1E" />
      <FaReact size={50} color="#61DAFB" />
      <FaNodeJs size={50} color="#339933" />
      <SiMongodb size={50} color="#47A248" />
      <SiFirebase size={50} color="#FFCA28" />
      <FaGitAlt size={50} color="#F05032" />
      <FaGithub size={50} color="#181717" />
    </div>
  );
};