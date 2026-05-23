export default function Perfil({ nombre, semestre, programa }: { nombre: string; semestre: string; programa: string }) {
    return (
        <div>
            <h1 className="text-[#ffffff]">
                Hola, {nombre}
            </h1>

            <h1 className="text-[#ffffff]">
                Semestre: {semestre}
            </h1>

            <h1 className="text-[#ffffff]">
                Programa: {programa}
            </h1>
        </div>
    )
}