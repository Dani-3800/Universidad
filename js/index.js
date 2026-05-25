const urlParams = new URLSearchParams(window.location.search);
const lenguaje = urlParams.get('lang') || 'ES';

const conf = document.createElement(`script`);
conf.type = 'text/javascript';
conf.src = `conf/config${lenguaje}.json`;
document.head.appendChild(conf);

conf.onload = () => {
    const search = urlParams.get(`search`) || '';
    
    // 1. Modificamos el título de la pestaña (Usa [0] porque getElementsByTagName devuelve lista)
    document.getElementsByTagName(`title`)[0].innerHTML = `${config.home}`;
    
    // 2. Insertamos las siglas de la UCV en tu span con ID siglas-ucv
    const siglasContainer = document.getElementById(`siglas-ucv`);
    if (siglasContainer) {
        siglasContainer.innerHTML = `${config.site[0]}<span id="siglas-ucv">${config.site[1]}</span>${config.site[2]}`;
    }
    
    // 3. Modificamos el input de búsqueda usando su ID real del HTML ("text")
    const inputBusqueda = document.getElementById(`text`);
    if (inputBusqueda) {
        inputBusqueda.placeholder = `${config.name}...`;
        if (search != '') {
            inputBusqueda.value = search;
        }
    }
    document.getElementById('busqueda').innerHTML = `${config.search}`;

    document.getElementsByTagName('footer')[0].innerHTML = `${config.copyRight}`;
    document.getElementById('semestre').innerHTML = `${config.semester}`;

    var cantPerfiles = profiles.length;
    var perfilesCargados = [];
    var contador = 0;
    
    const regex = new RegExp(`${search}`, 'i');
    
    const contenedor = document.getElementById("ContenedorPerfiles"); 
    
    if (contenedor) {
        contenedor.innerHTML = ''; // Limpiamos la tarjeta estática de prueba que tienes en el HTML

        for (let i = 0; i < cantPerfiles; i++) {
            if (search == '' || regex.test(profiles[i].name)) {
                
                // 🚀 INYECTAMOS LA ESTRUCTURA COMPLETA DE LA REDIRECCIÓN Y LA TARJETA
                // Corregido: Ahora sí mapea el nombre dentro del <p>
                contenedor.innerHTML += `
                        <div class="Perfil">
                            <img src="${profiles[i].ci}/${profiles[i].ci}Big${profiles[i].image_ext}" alt="${profiles[i].name}">
                            <div class="nombre">
                                <p>${profiles[i].name}</p>
                            </div>
                            <div class="borde"></div>
                        </div>
                `;
                
                perfilesCargados[contador] = i;
                contador++;
            }
        }
    }
    perfiles = document.getElementsByClassName('Perfil');
    for (let i = 0; i < cantPerfiles; i++) {
        perfiles[i].addEventListener("click", function () {
            window.location.href = `profile.html?lang=${lenguaje}&ci=${profiles[perfilesCargados[i]].ci}`;
        });
    }
};