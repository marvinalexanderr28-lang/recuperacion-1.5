document.addEventListener('DOMContentLoaded', () => {
    cargarPersonajes();
});

async function cargarPersonajes() {
    const contenedor = document.getElementById('grid-products');

    try {
        const respuesta = await fetch('https://rickandmortyapi.com/api/character');
        const datos = await respuesta.json();

        const personajes = datos.results;

        contenedor.innerHTML = '';

        personajes.forEach(personaje => {
            contenedor.innerHTML += `
                <article class="card">
                    <img src="${personaje.image}" alt="${personaje.name}">
                    
                    <div class="card-body">
                        <h3 class="card-text-title">${personaje.name}</h3>

                        <div class="info">
                            <p><span>Status:</span> ${personaje.status}</p>
                            <p><span>Species:</span> ${personaje.species}</p>
                            <p><span>Gender:</span> ${personaje.gender}</p>
                            <p><span>Origin:</span> ${personaje.origin.name}</p>
                        </div>
                    </div>
                </article>
            `;
        });

    } catch (error) {
        contenedor.innerHTML = `
            <p style="color: white; text-align:center; font-size: 18px;">
                Error al cargar los personajes.
            </p>
        `;
        console.error('Error:', error);
    }
}