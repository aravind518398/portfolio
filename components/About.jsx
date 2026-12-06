import { assets, infoList } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from 'motion/react'
const toolData = [
  {icon:'/images/git.png',link:'https://git-scm.com/downloads'},
  {icon: '/images/vscode.png',link:'https://code.visualstudio.com/download'},
  {icon: '/images/mongodb.png',link:'https://www.mongodb.com/try/download/community'},
  {icon: '/images/nextjs-icon.svg', link:'https://nextjs.org/'},
  {icon:'/images/figma.png',link:'https://www.figma.com/downloads/'}, 
  {icon:'/images/firebase.png', link:'https://firebase.google.com'},
  {icon: '/images/github-logo.svg', link:'https://github.com/aravind518398'},
  {icon: '/images/tailwind.webp', link: 'https://tailwindcss.com/'}, 
]

function About({ isDarkMode }) {
  return (
    <motion.div id='about' className='w-full min-w-0 px-5 py-10 scroll-mt-20 sm:px-10 lg:px-[12%] xl:px-[21%]'
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.h4
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className='text-center mb-2 text-lg '>Introduction</motion.h4>
      <motion.h2
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.4 }}
        className='text-center text-4xl sm:text-5xl'>About me</motion.h2>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className='flex w-full min-w-0 flex-col items-center gap-10 my-12 lg:flex-row lg:items-start lg:gap-16 lg:my-20'>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className='w-56 max-w-full rounded-3xl shadow-2xl sm:w-80'>
          <Image className='w-full rounded-3xl' src={isDarkMode?assets.user_image: assets.user_image} alt='user' />
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className='w-full min-w-0 flex-1'>
          <p className='mb-8 max-w-2xl break-words sm:mb-10'>I am an aspiring Full Stack Developer from Kerala, India, 
        with a strong interest in web and mobile application development. 
        I have hands-on experience with technologies such as HTML, CSS, JavaScript, React, and Next.js. 
        I am currently pursuing a BCA degree and continuously developing my skills in frontend and full-stack development. 
        I am passionate about creating responsive, user-friendly applications and learning modern technologies.
          </p>
          <motion.ul
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className='grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6'>
            {infoList.map(({ icon, iconDark, title, description }, index) => (
              <motion.li key={index}
                whileHover={{ scale: 1.05 }}
                className='min-w-0 border-[0.5px] border-gray-400 rounded-xl p-5 sm:p-6 cursor-pointer
                 hover:bg-[#f9f9f9] hover:-translate-y-1 duration-500 hover:shadow-black
                  dark:border-white dark:hover:shadow-white dark:hover:bg-dark-hover/50'>
                <Image src={isDarkMode ? iconDark : icon} alt={title} className='w-7 mt-3' />
                <h3 className='my-4 font-semibold text-gray-700 dark:text-white'>{title}</h3>
                <p className='text-gray-600 text-sm dark:text-white/80'>{description}</p>
              </motion.li>
            ))}
          </motion.ul>
          <motion.h4

            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}

            className='my-6 text-gray-700 dark:text-white/80'>Tools I use</motion.h4>

          <motion.ul
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className='flex flex-wrap items-center gap-3 sm:gap-5'>
            {toolData.map(({icon,link}, index) => (
              <li
                
                className='flex items-center justify-center w-12 sm:w-14 aspect-square border
                   border-gray-400 rounded-lg cursor-pointer hover:-translate-y-1 duration-500 
                   hover:shadow-black ' key={index}>
                <a href={link} target='_blank'><Image src={icon} alt='tool' width={20}
                  height={20} className={`w-5 sm:w-7 ${index === 6 || index === 3 ? "dark:invert" : ""}`} /></a>
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default About
