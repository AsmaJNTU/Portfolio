import React from 'react'
import project1 from '/project1.png'
import project2 from '/project2.png'
import project3 from '/project3.png'
import project4 from '/project4.png'
import project5 from '/project5.png'
import project6 from '/project6.png'

const ProjectCard = ({image, title, description, link})=>{
    return (
        <article className='realtive max-w-sm bg-gray-800 rounded overflow-hidden shadow-lg group'>
            <div className='absolute z-0 w-40 h-40 sm:w-60 sm:h-60 bg-[#cd3cf5] rounded-full blur-3xl opacity-50 -top-5 left-10'>

            </div>

        <div className='relative z-10'>
            <figure className='relative'>
                <img src={image} alt="Project 1" className='w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110' />
                <a href={link} target="_blank" rel='noopener noreferrer' className='absolute h-[202px] inset-0 flex items-center justify-center bg-purple-800 bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
                    <button className='bg-white font-medium text-black py-2 px-4 rounded-3xl shadow hover:text-white hover:bg-[#2879d5]'>
                        Live Preview
                    </button>
                </a>
            </figure>
            <div className='px-6 py-4'>
                <header>
                    <h3 className='text-white font-bold text-xl nb-2'>
                        {title}
                    </h3>
                </header>
                <p className='text-gray-200 text-base'>{description}</p>
            </div>
        </div>

        </article>
    );
};


export default function Project() {

    const listProjects = [
        {
            image:project1,
            title:"Food Order website",
            description: "This is a full stack food ordering website. Created with Complete functional Backend.",
            link:''
        },
        {
            image:project2,
            title:"Doctor Appointment",
            description: "This full stack project helps and play major role the crowed management in the hospitals and maintain the doctors Profiles.",
            link:''
        },
        {
            image:project3,
            title:"Stocks Trend Prediction",
            description: "This is a machine Learning Project. That use the model to predict the future trend based on the closing prices of the previous few days.",
            link:''
        },
        {
            image:project4,
            title:"Spam Detection",
            description: "Spam Detection is the machine learning model that take a string input precess through nlp and detect based on probability and then classify it.",
            link:''
        },
        {
            image:project5,
            title:"Diwali Sales Data Analysis",
            description: "This is the Diwali sales data analysis for a company spread across the India and derived the conclusion from the data..",
            link:''
        },
        {
            image:project6,
            title:"Online Shopping Website",
            description: "This is a frontend only website. That is providing the online shopping platform for the peoples.",
            link:''
        }
    ]

  return (
    <main id='myproject' className='p-4'>
        <section data-aos='fade-up' data-aos-delay='300'>
            <header className='text-center'>
                <h1 className='text-3xl text-white sm:text-4xl font-bold mb-6'>
                    My <span className='text-purple-400'>Projects</span>
                </h1>
                <p className='text-gray-400 mt-2 sm:mt-4 text-sm sm:text-base '>
                    Here are some of My Projects that I have created while learning these technologies.
                </p>
            </header>
        </section>

        <section data-aos='fade-up' data-aos-delay='500' className='flex flex-wrap gap-4 justify-center mt-6'>
            {
                listProjects.map((project, index)=>(
                    <ProjectCard 
                    key={index}
                    image={project.image} 
                    title={project.title} 
                    description={project.description} 
                    link={project.link} />
                ))
            }
        </section>
        
    </main>
  )
}
