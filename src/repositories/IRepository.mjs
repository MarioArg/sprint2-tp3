class IRepository{
    obtenerPorId (id){
        throw new Error (`Metodo ${this.obtenerPorId()} no implementado`);
    }
    obtenerTodos (){
        throw new Error (`Metodo ${this.obtenerTodos()} no implementado`);
    }
    buscarPorAtributo (atributo,valor) {
        throw new Error (`Metodo ${this.buscarPorAtributo()} no implementado`);
    }
    obtenerMayoresde30 (){
        throw new Error ( `Metodo ${this.obtenerMayoresde30} no implementado`);
    }
}

export default IRepository;