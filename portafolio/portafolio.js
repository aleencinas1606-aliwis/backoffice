import * as projects from './projectos.js';

window.addEventListener('DOMContentLoaded', async () => {
    if (window.tsParticles) {
        await window.tsParticles.load("stars-container", {
            particles: {
                number: { value: 110, density: { enable: true, area: 800 } },
                color: { value: ["#ffffff", "#faa0cd", "#ff69b4"] },
                shape: { type: "star" },
                opacity: {
                    value: { min: 0.2, max: 0.9 },
                    animation: { enable: true, speed: 1.5, minimumValue: 0.1 }
                },
                size: { value: { min: 1, max: 3.5 } },
                move: {
                    enable: true,
                    speed: 0.4,
                    direction: "top",
                    outModes: { default: "out" }
                }
            }
        });
    }

    const container = document.querySelector('.fireworks-container');
    const FireworksClass = window.Fireworks?.Fireworks || window.Fireworks?.default || window.Fireworks;
    if (container && typeof FireworksClass === 'function') {
        const fireworks = new FireworksClass(container, {
            autoresize: true,
            opacity: 0.65,
            acceleration: 1.03,
            friction: 0.97,
            gravity: 1.4,
            particles: 70,
            traceLength: 3,
            traceSpeed: 8,
            explosion: 6,
            intensity: 22,
            flickering: 50,
            lineStyle: 'round',
            hue: { min: 315, max: 350 },
            delay: { min: 25, max: 50 },
            rocketsPoint: { min: 15, max: 85 },
            lineWidth: { explosion: { min: 1.5, max: 3.5 }, trace: { min: 1, max: 2.5 } },
            brightness: { min: 60, max: 90 },
            decay: { min: 0.015, max: 0.03 }
        });
        fireworks.start();
    }


        const tituloEl = document.getElementById('titulo-animado');
        const textoTitulo = "ALEJANDRA ENCINAS AYALA";
        if (tituloEl) {
            tituloEl.textContent = "";
            let i = 0;
            const escribir = setInterval(() => {
                tituloEl.textContent += textoTitulo.charAt(i);
                i++;
                if (i >= textoTitulo.length) clearInterval(escribir);
            }, 85);
        }    

    const carousel = document.getElementById('projects');
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');

    if (btnPrev && btnNext && carousel) {
        btnPrev.addEventListener('click', () => {
            carousel.scrollBy({ left: -344, behavior: 'smooth' });
        });
        btnNext.addEventListener('click', () => {
            carousel.scrollBy({ left: 344, behavior: 'smooth' });
        });
    }
});

const divProjects = document.getElementById('projects');
async function refresh() {
    try {
        const request = await projects.getPublicProjects("00000267702");
        const projectList = Array.isArray(request) ? request : request?.projects;

        if (projectList && projectList.length > 0) {
            divProjects.innerHTML = '';
            projectList.forEach(project => {
                const divProject = document.createElement("div");
                divProject.classList.add("project");
                divProject.id = project._id;

                let techItems = "";
                if (project.technologies && project.technologies.length !== 0) {
                    techItems = `<p class="etiqueta-rosa"><strong>REPARTO / TECNOLOGÍAS:</strong></p>\n<div class="projects-section"><ul>`;
                    techItems += project.technologies
                        .map(tech => `<li>${tech}</li>`)
                        .join('');
                    techItems += "</ul></div>";
                }

                const imgUrl = Array.isArray(project.images) && project.images.length > 0
                    ? project.images[0]
                    : (typeof project.images === 'string' && project.images ? project.images : './Fondo4.jpg');

                divProject.innerHTML = `
                    <div>
                        <h3>${project.title}</h3>
                        <img src="${imgUrl}" alt="${project.title}" loading="lazy">
                        <p class="description">${project.description || ''}</p>
                        ${techItems}
                    </div>
                    <div class="repository">
                        <a href="${project.repository}" target="_blank" class="btn-enviar">Ver Estreno / Repo</a>
                    </div>
                `;
                divProjects.appendChild(divProject);
            });
        } else {
            divProjects.innerHTML = '<p class="mensaje-carga">Aún no hay estrenos registrados en cartelera</p>';
        }
    } catch (error) {
        console.error("Error al cargar proyectos:", error);
        divProjects.innerHTML = '<p class="mensaje-carga">No se pudieron cargar los proyectos</p>';
    }
}
refresh();


