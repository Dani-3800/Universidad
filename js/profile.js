console.log("Log afuera: ",this);

const urlParams = new URLSearchParams(window.location.search);
const lenguaje = urlParams.get('lang') || `ES`;

const conf = document.createElement('script');
conf.type = `text/javascript`;
conf.src = `conf/config${lenguaje}.json`; // Corregido: lenguaje
document.head.appendChild(conf);

conf.onload = () => {
    console.log("log en onload:", this);

    const search = urlParams.get(`search`) || '';
    
    // 1. Título de la pestaña
    if (document.getElementsByTagName(`title`)[0]) {
        document.getElementsByTagName(`title`)[0].innerHTML = `${config.home}`;
    }
    
    // 2. Siglas del logo
    const siglasContainer = document.getElementById(`siglas-ucv`);
    if (siglasContainer) {
        siglasContainer.innerHTML = `${config.site[0]}<span id="siglas-ucv">${config.site[1]}</span>${config.site[2]}`;
    }
    siglasContainer.addEventListener("click",function(){
        console.log("log click logo:", this);
        window.location.href = `index.html`;
    });
    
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
    // 4. Botón de búsqueda (busqueda con minúscula)
    const botonBusqueda = document.getElementById('busqueda');
    if (botonBusqueda) {
        console.log("log click boton:", this);
        botonBusqueda.innerHTML = `${config.search}`;
    }
    const botonBusquedaMini = document.getElementById(`busquedaMini`);
    if (botonBusquedaMini) {botonBusquedaMini.innerHTML = `${config.search}`;}
    // 5. Footer
    if (document.getElementById('footerPerfil')) {
        document.getElementById('footerPerfil').innerHTML = `<hr><p>${config.copyRight}</p>`;
    }

    const descripcion = document.getElementsByClassName(`inf`);
    const dato = document.getElementsByClassName(`Dato`);

    const cedula = urlParams.get(`ci`); // Tu variable real
    
    if (cedula) {
        const script = document.createElement(`script`);
        script.type = 'text/javascript';
        script.src = `${cedula}/profile.json`; // Corregido: cedula en vez de ci
        document.head.appendChild(script);

        script.onload = () => {
            // Mapeo de datos básicos del alumno
            const imgPerfil = document.getElementById(`ImagenPerfil`);
            if (imgPerfil) imgPerfil.src = `${cedula}/${cedula}Big${profile.image_ext}`;
            
            const txtNombre = document.getElementById(`nombre`);
            if (txtNombre) txtNombre.innerHTML = `${profile.name}`;
            
            const txtDesc = document.getElementById(`Descripcion`);
            if (txtDesc) txtDesc.innerHTML = `${profile.descripcion}`;

        descripcion[0].innerHTML = `${config.color}:`;
        dato[0].innerHTML = `${profile.color}`;

             //Rellenar Libros Favoritos en la tabla
            if (profile.book.length > 1) {
                descripcion[1].innerHTML = `${config.book[1]}:`;
            } else {
                descripcion[1].innerHTML = `${config.book[0]}:`;
            }
            for (let i = 0; i < profile.book.length - 1; i++) {
                dato[1].innerHTML += `${profile.book[i]}, `;
            }
            dato[1].innerHTML += `${profile.book[profile.book.length - 1]}`;

            if (profile.music.length > 1){
                descripcion[2].innerHTML = `${config.music[1]}:`;
            } else {
                descripcion[2].innerHTML= `${config.music[0]}:`;
            }
            for (let i = 0; i < profile.music.length-1; i++){
                dato[2].innerHTML += `${profile.music[i]}, `;
            }
            dato[2].innerHTML += `${profile.music[profile.music.length - 1]}`;

            if (profile.video_game.length > 1) {
                descripcion[3].innerHTML = `${config.video_game[1]}:`;
            } else {
                descripcion[3].innerHTML = `${config.video_game[0]}:`;
            }
            for (let i = 0; i < profile.video_game.length - 1; i++) {
                dato[3].innerHTML += `${profile.video_game[i]}, `;
            }
            dato[3].innerHTML += `${profile.video_game[profile.video_game.length - 1]}`;

            descripcion[4].innerHTML = `${config.language}:`;
            for (let i = 0; i < profile.language.length - 1; i++) {
                dato[4].innerHTML += `${profile.language[i]}, `;
            }
            dato[4].innerHTML += `${profile.language[profile.language.length - 1]}`;

            let textoCorreo = config.email.replace("[email]", `<a id="correo" href="mailto:${profile.email}">${profile.email}</a>`);
            document.getElementById('txtcorreo').innerHTML = textoCorreo;
        };
    }
};