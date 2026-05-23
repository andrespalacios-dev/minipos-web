// StudentsPage.tsx

import { useState } from "react";

import {
    useCreateStudent,
    useStudents,
    useUpdateStudent,
    useDeleteStudent,
} from "../api/students.queries";

export default function StudentsPage() {

    const {
        data = [],
        isLoading,
        isError,
        error,
        refetch,
    } = useStudents();

    const createMut = useCreateStudent();
    const deleteMut = useDeleteStudent();
    const updateMut = useUpdateStudent();

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [editingId, setEditingId] = useState<number | null>(null);

    async function onCreate(e: React.FormEvent) {
        e.preventDefault();

        if (editingId !== null) {

            await updateMut.mutateAsync({
                id: editingId,
                dto: {
                    fullName,
                    email,
                },
            });

            setEditingId(null);

        } else {

            await createMut.mutateAsync({
                id: 0,
                fullName,
                email,
            });

        }

        setFullName("");
        setEmail("");
    }

    return (
        <div className="min-h-screen bg-slate-50">

            <header className="border-b bg-white">
                <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
                    <h1 className="text-xl font-semibold">
                        Students
                    </h1>

                    <button
                        className="rounded-lg border px-3 py-2"
                        onClick={() => refetch()}
                    >
                        Reintentar/Refrescar
                    </button>
                </div>
            </header>

            <main className="mx-auto max-w-5xl px-4 py-6 space-y-4">

                <form
                    onSubmit={onCreate}
                    className="rounded-xl border bg-white p-4 space-y-3"
                >

                    <p className="text-sm text-slate-600">
                        <b>Mutation (POST)</b>: crea student y luego invalida cache para refrescar listado.
                    </p>

                    <div className="grid gap-3 md:grid-cols-2">

                        <div>
                            <label className="block text-sm font-medium mb-1">
                                Nombre completo
                            </label>

                            <input
                                className="w-full rounded-lg border px-3 py-2"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">
                                Email
                            </label>

                            <input
                                type="email"
                                className="w-full rounded-lg border px-3 py-2"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                    </div>

                    <div className="flex gap-2">
                        <button
                            className="rounded-lg bg-black px-4 py-2 text-white disabled:opacity-50"
                            disabled={
                                createMut.isPending ||
                                updateMut.isPending
                            }
                        >
                            {editingId !== null
                                ? updateMut.isPending
                                    ? "Actualizando..."
                                    : "Actualizar"
                                : createMut.isPending
                                    ? "Creando..."
                                    : "Crear"}
                        </button>

                        {editingId !== null && (

                            <button
                                type="button"
                                className="rounded-lg border px-4 py-2"
                                onClick={() => {
                                    setEditingId(null);
                                    setFullName("");
                                    setEmail("");
                                }}
                            >
                                Cancelar
                            </button>

                        )}

                    </div>

                    {createMut.isError && (
                        <p className="text-sm text-red-600">
                            Error creando: {String(createMut.error)}
                        </p>
                    )}

                </form>

                <div className="rounded-xl border bg-white">

                    <div className="p-4 border-b">

                        {isLoading && (
                            <p className="text-sm text-slate-600">
                                Cargando…
                            </p>
                        )}

                        {isError && (
                            <p className="text-sm text-red-600">
                                Error: {String(error)}
                            </p>
                        )}

                        {!isLoading && !isError && (
                            <p className="text-sm text-slate-600">
                                {data.length} registro(s)
                            </p>
                        )}

                    </div>

                    <div className="overflow-x-auto">

                        <table className="w-full text-sm">

                            <thead className="bg-slate-50 text-left">
                                <tr>
                                    <th className="p-3">
                                        Nombre completo
                                    </th>

                                    <th className="p-3">
                                        Email
                                    </th>

                                    <th className="p-3 w-28">
                                        Acciónes
                                    </th>
                                </tr>
                            </thead>

                            <tbody>

                                {data.map((s) => (

                                    <tr
                                        key={s.id}
                                        className="border-t"
                                    >

                                        <td className="p-3">
                                            {s.fullName}
                                        </td>

                                        <td className="p-3">
                                            {s.email}
                                        </td>

                                        <td className="p-3 flex gap-2">

                                            <button
                                                className="rounded-md border px-2 py-1 hover:bg-slate-50"
                                                onClick={() => {
                                                    setEditingId(s.id);
                                                    setFullName(s.fullName);
                                                    setEmail(s.email);
                                                }}
                                            >
                                                Editar
                                            </button>

                                            <button
                                                className="rounded-md border px-2 py-1 hover:bg-slate-50 disabled:opacity-50"
                                                disabled={deleteMut.isPending}
                                                onClick={() => {

                                                    if (
                                                        !confirm(
                                                            "¿Seguro que deseas borrar este student?"
                                                        )
                                                    ) return;

                                                    deleteMut.mutate(s.id);
                                                }}
                                            >
                                                Borrar
                                            </button>

                                        </td>

                                    </tr>

                                ))}

                                {!isLoading &&
                                    !isError &&
                                    data.length === 0 && (

                                        <tr>
                                            <td
                                                className="p-6 text-center text-slate-500"
                                                colSpan={3}
                                            >
                                                No hay registros.
                                            </td>
                                        </tr>

                                    )}

                            </tbody>

                        </table>

                    </div>

                    {deleteMut.isError && (
                        <div className="p-4">
                            <p className="text-sm text-red-600">
                                Error borrando: {String(deleteMut.error)}
                            </p>
                        </div>
                    )}

                </div>

            </main>

        </div>
    );
}