import React from 'react';
import { GithubIcon, LinkedinIcon, MailIcon, PhoneIcon } from './components/Icons';

// Type Definitions
export interface ProjectData {
  id: string;
  title: string;
  location: string;
  role: string;
  period: string;
  description: string[];
  technologies: string[];
  links: {
    github: string | null;
    live: string | null;
  };
}

export interface ExperienceData {
  company: string;
  location: string;
  role: string;
  period: string;
  responsibilities: string[];
}

export interface EducationData {
    degree: string;
    college: string;
    university: string;
    gradYear: number;
    concentrations: string[];
    coursework: string[];
}

export interface Skill {
    name: string;
    level: number;
}

export interface SkillsData {
    Programming: Skill[];
    Technical: Skill[];
    Languages: Skill[];
    Interests: string[];
}

export interface BlogPost {
    id: number;
    slug: string;
    title: string;
    date: string;
    author: string;
    excerpt: string;
    imageUrl: string;
    content: string[];
}

export interface PortfolioData {
    name: string;
    title: string;
    profileSummary: string;
    contact: {
        email: string;
        phone: string;
        socialLinks: {
            href: string;
            icon: React.FC;
            label: string;
        }[]
    };
    experience: ExperienceData;
    projects: ProjectData[];
    education: EducationData;
    skills: SkillsData;
    blog: {
        posts: BlogPost[];
    }
}

// Data
export const portfolioData: PortfolioData = {
  name: 'Sugam Gelal',
  title: 'MERN Stack Developer',
  profileSummary: 'An enthusiastic and fast-learning beginner MERN stack developer with foundational skills in MongoDB, Express.js, React, and Node.js. Proficient in creating dynamic, responsive user interfaces with React, developing RESTful APIs, and integrating front-end and back-end functionalities. Eager to expand my knowledge, tackle new challenges, and grow as a developer while contributing to impactful projects.',
  contact: {
      email: 'sugamgelal@gmail.com',
      phone: '+9779815397684',
      socialLinks: [
        { href: 'mailto:sugamgelal@gmail.com', icon: MailIcon, label: 'Email' },
        { href: 'tel:+9779815397684', icon: PhoneIcon, label: 'Phone' },
        { href: 'https://www.linkedin.com/in/sugam-gelal', icon: LinkedinIcon, label: 'LinkedIn' },
        { href: 'https://github.com/sugamgelal10', icon: GithubIcon, label: 'GitHub' },
      ]
  },
  experience: {
    company: 'Future Codes',
    location: 'Kathmandu, Nepal',
    role: 'Frontend Developer',
    period: '2024 - present',
    responsibilities: [
      'Contributed to the development of several software solutions, primarily using TypeScript and PHP.',
      'Actively participated in code reviews, system design discussions, and cross-functional team meetings to align technical solutions with business objectives and user needs.'
    ]
  },
  projects: [
    {
      id: 'project-1',
      title: 'Investment Recommendation System',
      location: 'Lalitpur, Nepal',
      role: 'Team Lead',
      period: '2023-2024',
      description: [
        'Engineered a sophisticated recommendation engine using a collaborative filtering algorithm to deliver personalized investment suggestions, increasing user engagement.',
        'Developed a dynamic and responsive user interface with Next.js and TypeScript, focusing on optimal user experience and data visualization.',
      ],
      technologies: ['Next.js', 'TypeScript', 'Python', 'Machine Learning', 'Collaborative Filtering'],
      links: {
        github: 'https://github.com/sugamgelal10',
        live: null,
      },
    },
    {
      id: 'project-2',
      title: 'ImageSecure',
      location: 'Lalitpur, Nepal',
      role: 'Team Lead',
      period: '2024-present',
      description: [
        'Implemented a Convolutional Neural Network (CNN) to generate unique image fingerprints, providing a robust solution to prevent digital art duplication and protect intellectual property.',
        'Built a full-stack MERN application, including a React.js interface for artists to manage their portfolios and an Express.js API for secure communication.',
        'Designed and managed the MongoDB database schema to efficiently store user data, image fingerprints, and portfolio metadata.',
      ],
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'CNN', 'TensorFlow'],
      links: {
        github: 'https://github.com/sugamgelal10',
        live: null,
      },
    },
  ],
  education: {
    degree: 'Bachelor in Computer Engineering',
    college: 'Himalaya College of Engineering',
    university: 'Tribh-uvan University',
    gradYear: 2025,
    concentrations: ['MERN and Next.Js Web Development'],
    coursework: ['Object-Oriented Programming', 'Discrete Mathematics', 'Data Structure and Algorithm', 'Artificial Intelligence', 'Software engineering Approaches'],
  },
  skills: {
    Programming: [
      { name: 'React.Js', level: 95 },
      { name: 'Next.Js', level: 90 },
      { name: 'JavaScript', level: 90 },
      { name: 'NodeJs', level: 85 },
      { name: 'ExpressJS', level: 85 },
      { name: 'MongoDB', level: 80 },
      { name: 'Python', level: 75 },
      { name: 'C/C++', level: 70 },
    ],
    Technical: [
        { name: 'Data Structures & Algorithms', level: 85 },
        { name: 'Machine Learning', level: 70 },
    ],
    Languages: [
        { name: 'English', level: 90 },
        { name: 'Nepali', level: 100 },
        { name: 'Hindi', level: 75 },
    ],
    Interests: ['Sports', 'Video Games'],
  },
  blog: {
      posts: [
          {
              id: 1,
              slug: 'mastering-react-hooks',
              title: 'Mastering React Hooks: A Deep Dive',
              date: '2024-07-15',
              author: 'Sugam Gelal',
              excerpt: 'Unlock the full potential of functional components in React. This guide covers everything from useState and useEffect to creating your own custom hooks.',
              imageUrl: 'https://picsum.photos/seed/react-hooks/800/400',
              content: [
                'React Hooks have revolutionized how we write components. Before their introduction in React 16.8, functional components were stateless. If you needed state or lifecycle methods, you had to refactor your component into a class. Hooks changed that, allowing us to use state and other React features without writing a class.',
                'The most fundamental hooks are `useState` and `useEffect`. `useState` allows you to add state to your functional components. It returns a pair: the current state value and a function that lets you update it. `useEffect` lets you perform side effects in functional components. It serves the same purpose as `componentDidMount`, `componentDidUpdate`, and `componentWillUnmount` in React classes, but unified into a single API.',
                'Beyond the basics, hooks like `useContext`, `useReducer`, `useCallback`, and `useMemo` provide powerful tools for managing complex state, optimizing performance, and sharing logic. The real magic, however, lies in creating custom hooks. By extracting component logic into reusable functions, you can write cleaner, more maintainable, and highly composable code. This guide will walk you through practical examples to solidify your understanding and help you master these essential tools.',
              ]
          },
          {
              id: 2,
              slug: 'building-a-restful-api-with-express',
              title: 'Building a RESTful API with Node.js and Express',
              date: '2024-07-02',
              author: 'Sugam Gelal',
              excerpt: 'A step-by-step tutorial on creating a robust and scalable RESTful API using the power of Node.js and the simplicity of the Express framework.',
              imageUrl: 'https://picsum.photos/seed/express-api/800/400',
              content: [
                'Node.js has become the go-to platform for building fast and scalable network applications. When paired with Express.js, a minimal and flexible Node.js web application framework, creating a powerful RESTful API becomes incredibly straightforward.',
                'This tutorial will guide you through the entire process, from setting up your project to deploying your API. We will cover essential concepts like routing, middleware, handling requests and responses, and connecting to a MongoDB database using Mongoose. You will learn how to structure your application for scalability and maintainability, implement proper error handling, and secure your endpoints.',
                'By the end of this guide, you will have a solid foundation for building your own backend services. Whether you are creating a backend for a web app, a mobile app, or any other client, the skills you learn here will be invaluable in your journey as a full-stack developer.',
              ]
          },
          {
              id: 3,
              slug: 'the-power-of-tailwind-css',
              title: 'Why I Fell in Love with Tailwind CSS',
              date: '2024-06-20',
              author: 'Sugam Gelal',
              excerpt: 'Discover how this utility-first CSS framework can drastically speed up your development workflow and help you create beautiful, custom designs without leaving your HTML.',
              imageUrl: 'https://picsum.photos/seed/tailwind-css/800/400',
              content: [
                'For years, the debate in the CSS world often revolved around methodologies like BEM, SMACSS, or CSS-in-JS solutions. Then came Tailwind CSS, a utility-first framework that challenged traditional approaches. Instead of providing pre-styled components, Tailwind gives you low-level utility classes that let you build completely custom designs directly in your markup.',
                'At first, this might seem messy. Your HTML can get cluttered with classes. However, the productivity gains are immense. You are no longer context-switching between your HTML and CSS files, and you don\'t have to spend time inventing class names for every small component. This "utility-first" workflow allows for rapid prototyping and development without sacrificing design consistency.',
                'Furthermore, with features like Just-in-Time (JIT) compilation, responsive design variants, and dark mode support, Tailwind is incredibly powerful and flexible. It encourages a component-based mindset and, when combined with frameworks like React or Vue, makes creating a consistent and maintainable design system easier than ever.',
              ]
          }
      ]
  }
};