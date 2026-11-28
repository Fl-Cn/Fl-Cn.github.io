import proj0img0 from '../assets/images/projects/project0/proj0img0.png'
import proj0img1 from '../assets/images/projects/project0/proj0img1.png'
import proj1img0 from "../assets/images/projects/project1/proj1img0.png"
import proj1img1 from "../assets/images/projects/project1/proj1img1.png"
import proj3img0 from  "../assets/images/projects/project3/proj3img0.gif"





export const projects = [
  {
    id: "paper-exploration",
    title: "Personal project - Paper Exploration - NeRF",
    description :{
      text:
      "A partial paper-driven reimplementation of the original NeRF publication for learning purposes."},
    date: "2026-06",

    images: [
      
      proj3img0,
    ],

    technologies: ["Python", "Pytorch"],
    github: "https://github.com/Fl-Cn/NeRF_paper_exploration",
  },

    {
    id: "technical-internship",
    title: "Technical internship - Blender Add-on Development for light-transport analysis",
    description :{
      text:
      `Developed an add-on to retrieve computed and hand-drawn shadows of objects on textures and calculate their differences.

      This was my first internship in a research laboratory. The idea here was to evaluate Blender as a tool for the assessment of the correctness of shadows depiction in paintings.
      
      The add-on integrates Blender's existing features of manually drawing on texture and baking shadows on textures through a button-based workflow. It also contains RMSE computation and a repositioning of the 3D object relying on this metric minimization.
      `,
      highlights: [
        "Blender add-on development",
        "Workflow automation",
        // "Shadow comparison and RMSE analysis",
        // "Object positioning optimization",
        "RMSE-based optimization",
      ],
    },
      
    date: "2022-06",

    images: [
      proj0img0,
      proj0img1,
    ],

    technologies: ["Blender", "Python","bpy"],
    github: undefined,
  },

  {
    id: "apprenticeship-phase1",
    title: "Apprenticeship contract - Atomistic constructor - Exploration and Prototyping",
    description: {
      text: `Evaluated efficient object representations for an interactive 3D molecular visualizer and editor application. 

      Following my intuition (developped during my technical internship) that geometry processing would become one of the main bottlenecks, I first considered LOD techniques, then thought of billboarding and impostor-based representations. I later found the latter in the literature, using view-dependent impostors precisely for molecular rendering, and implemented it as a prototype based on the publication.`,

      highlights: [
        "Literature review",
        "Paper-driven implementation",
        "Reverse engineering of existing software",
      ],
    },
    date: "2024-08",

    images: [
      proj1img0,
      proj1img1,
    ],

    technologies: ["C++", "OpenGL","GLSL"],
    github: undefined,
  },

  {
    id: "apprenticeship-phase2",
    title: "Apprenticeship contract - Atomistic constructor - Integration",
    description: {
      text: `Selected a similar molecular visualization software and added interactive construction features.


      Building on an existing web application using impostor-based representations for biomolecular visualization, I added real-time interactive features for atomistic structures construction and edition, corresponding to the user workflows of the client team.

      `,

      highlights: [
        "Feature development",
        "Integration into an existing codebase",
        "User interviews and UI/UX considerations",
      ],
    },
    date: "2025-08",

    images: [

    ],

    technologies: ["JavaScript", "WebGL", "Three.js"],
    github: undefined,
  },


];