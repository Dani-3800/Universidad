const urlParams = new URLSearchParams(window.location.search);
const lenguaje = urlParams.get('lang') || 'ES';

const conf = document.createElement(`script`);
conf.type = 'text/javascript';
conf.src = `conf/config${lenguaje}.json`;
document.head.appendChild(conf);

conf.onload = () => {
    const search = urlParams.get(`search`) || '';
    
    // 1. Título de la pestaña
    if (document.getElementsByTagName(`title`)[0]) {
        document.getElementsByTagName(`title`)[0].innerHTML = `${config.home}`;
    }
    
    // 2. Siglas de la UCV
    const siglasContainer = document.getElementById(`siglas-ucv`);
    if (siglasContainer) {
        siglasContainer.innerHTML = `${config.site[0]}<span id="siglas-ucv">${config.site[1]}</span>${config.site[2]}`;
    }
    
    // 3. Input de búsqueda
    const inputBusqueda = document.getElementById(`text`);
    if (inputBusqueda) {
        inputBusqueda.placeholder = `${config.name}...`;
        if (search != '') {
            inputBusqueda.value = search;
        }
    }

    const inputBusquedaMini = document.getElementById(`textMini`);
    if (inputBusquedaMini) {
        inputBusquedaMini.placeholder = `${config.home}...`;
        if(search != ''){inputBusqueda.value = search;}
    }
    
    const botonBusqueda = document.getElementById('busqueda');
    if (botonBusqueda) {
        botonBusqueda.innerHTML = `<p>${config.search}</p>`;
    }

    const botonBusquedaMini = document.getElementById(`busquedaMini`);
    if (botonBusquedaMini) {botonBusquedaMini.innerHTML = `${config.search}`;}

    const txtMiPerfil = document.getElementById(`MiPerfil`);
    if(txtMiPerfil) {
        txtMiPerfil.innerHTML = `${config.profile}`;
    }

    // 4. Footer
    if (document.getElementsByTagName('footer')[0]) {
        document.getElementsByTagName('footer')[0].innerHTML = `<p>${config.copyRight}</p>`;
    }
    
    const txtSemestre = document.getElementById('semestre');
    if (txtSemestre) {
        txtSemestre.innerHTML = `${config.semester}`;
    }

   
    const formulario = document.getElementById('buscador-container') || document.querySelector('form');
    if (formulario && inputBusqueda) {
        formulario.addEventListener('submit', function (event) {
            event.preventDefault();
            window.location.href = `index.html?lang=${lenguaje}&search=${inputBusqueda.value.trim()}`;
        });
    }



    var cantPerfiles = profiles.length;
    var perfilesCargados = [];
    var contador = 0;
    
    const regex = new RegExp(`${search}`, 'i');
    const contenedor = document.getElementById("ContenedorPerfiles"); 
    
    if (contenedor) {
        contenedor.innerHTML = '';

        for (let i = 0; i < cantPerfiles; i++) {
            if (search == '' || regex.test(profiles[i].name)) {
                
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

    const txtNoEncontrado = document.getElementById("noEncontrado");
    if (contador == 0 && txtNoEncontrado) {
        txtNoEncontrado.innerHTML = `${config.no_found.replace("[query]", `&nbsp<b>${search}</b>`)}`;
    }
    
  
    const perfiles = document.getElementsByClassName('Perfil');
    for (let i = 0; i < contador; i++) {
        if (perfiles[i]) {
            perfiles[i].addEventListener("click", function () {
                window.location.href = `profile.html?lang=${lenguaje}&ci=${profiles[perfilesCargados[i]].ci}`;
            });
        }
    }

    siglasContainer.addEventListener("click",function(){
        window.location.href = `index.html`;
    });
};

document.getElementById("Menu").addEventListener("click", function () {
    if (document.getElementById("menuDesplegable").style.display == 'none') {
        document.getElementById("menuDesplegable").style.display = 'flex';
    } else {
        document.getElementById("menuDesplegable").style.display = 'none';
    }
});