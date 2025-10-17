export function renderizarSuperHeroe (superheroe){
    return {
        Nombre: superheroe.nombreSuperheroe,
        "Nombre Real": superheroe.nombreReal,
        Edad: superheroe.edad,
        "Planeta de Origen": superheroe.planetaOrigen,
        Debilidad: superheroe.debilidad,
        Poderes: superheroe.poder,
        Aliados: superheroe.aliado,
        Enemigos: superheroe.enemigo
    };
};

export function renderizarListaSuperheroes (superheroes){
    return superheroes.map (superheroe => renderizarSuperHeroe (superheroe));
};

