import React from 'react'
import Certificate1 from '/Certificate1.png'
import Certificate2 from '/Certificate2.png'
import Certificate3 from '/Certificate3.png'

const CertificatesCard = ({image, title, description, link})=>{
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


export default function Certificates() {

    const listCertificates = [
        {
            image:Certificate1,
            title:"Machine Learning with Python",
            description: "IBM SkillsBuild acknowledges the following student accomplishment for Machine Learning with Python.",
            link:'https://courses.skillsbuild.skillsnetwork.site/certificates/d342a95d223d41ecbe49f2aee460c5cf'
        },
        {
            image:Certificate2,
            title:"IBM Certified - Machine Learning",
            description: "Cognitive Class acknowledges the following student accomplishment for A Quick Introduction to Machine Learning.",
            link:'https://courses.cognitiveclass.ai/certificates/02226533363d4b0c9ecffd67597520a8'
        },
        {
            image:Certificate3,
            title:"Python 101 for Data Science",
            description: "Cognitive Class acknowledges the following student accomplishment for Python 101 for Data Science.",
            link:'https://courses.cognitiveclass.ai/certificates/f761bb54a8274bb2a4f079923c2fe300'
        }
    ]

  return (
    <main id='myproject' className='p-4 mt-[10rem]'>
        <section data-aos='fade-up' data-aos-delay='300'>
            <header className='text-center'>
                <h1 className='text-3xl text-white sm:text-4xl font-bold mb-6'>
                    My <span className='text-purple-400'>Certifications</span>
                </h1>
                <p className='text-gray-400 mt-2 sm:mt-4 text-sm sm:text-base '>
                    These are some of the Certificates I have earned from various institutions.
                </p>
            </header>
        </section>

        <section data-aos='fade-up' data-aos-delay='500' className='flex flex-wrap gap-4 justify-center mt-6'>
            {
                listCertificates.map((project, index)=>(
                    <CertificatesCard 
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
