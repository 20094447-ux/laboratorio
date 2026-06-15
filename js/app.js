document.addEventListener('DOMContentLoaded', () => {
    cargarcategoria();
    document.getElementById('categoria').addEventListener('change', (e)=> {
        const categoriaeleccionada = e.target.value;
        cargarProductos(categoriaeleccionada);
    })

})

function cargarcategoria() {
    const listacategoria = document.getElementById('categoria')
    fetch('https://dummyjson.com/recipes/tags')
        .then(respuesta => respuesta.json())
        .then(categoria => {
            categoria.forEach(categoria => {
                listacategoria.appendChild(new Option(categoria, categoria))
            });
            cargarcategoria(categoria[0]);

    })
}