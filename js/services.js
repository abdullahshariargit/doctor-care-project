const services=[
       {   id: 1, 
           title: "Consulta Médica", 
            description: "Agende uma consulta com nossos"+
            " médicos especializados para avaliação e tratamento de diversas condições de saúde.", 
       },

       {
              id: 2,
              title: "Exames LaboratoriaisSaúde Hormonal",
              description: "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim.",
       },
       {
              id: 3,
              title: "Exames Laboratoriais",
              description: "Realize exames laboratoriais precisos e rápidos para diagnósticos eficazes.",
       },
       {
              id: 4,
              title: "Bem-estar mental",
              description: "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim.",
       },
       {
              id: 5,
              title: "Cuidados Pediátricose",
              description: "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim.",
       },
       {
              id: 6,
              title: "Saúde do Coração",
              description: "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim.",
       }
]

function generateServiceHTML(service) {
    return `<div class="bg-white shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer
                rounded-lg overflow-hidden ">
                <div class="p-6 text-left">
                <img src="./images/service-icon.png" alt="service icon">
              <h3 class="text-2xl font-semibold my-4">${service.title}</h3>
              <p class="text-gray-700 mb-4">${service.description}</p>
                </div>
            </div>`;
}
const servicecontainer=document.getElementById("service-container");
servicecontainer.innerHTML=services.map((service=>generateServiceHTML(service))).join("");