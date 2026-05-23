// students.queries.ts

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    studentsApi,
    type CreateStudentDto,
    type UpdateStudentDto,
} from "./students";

const keys = {
    all: ["students"] as const,
};

export function useStudents() {
    return useQuery({
        queryKey: keys.all,
        queryFn: studentsApi.list,
    });
}

export function useCreateStudent() {
    const qc = useQueryClient();

    return useMutation({
        mutationFn: (dto: CreateStudentDto) =>
            studentsApi.create(dto),

        onSuccess: () =>
            qc.invalidateQueries({
                queryKey: keys.all,
            }),
    });
}

export function useUpdateStudent() {
    const qc = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            dto,
        }: {
            id: number;
            dto: UpdateStudentDto;
        }) => studentsApi.update(id, dto),

        onSuccess: () =>
            qc.invalidateQueries({
                queryKey: keys.all,
            }),
    });
}

export function useDeleteStudent() {
    const qc = useQueryClient();

    return useMutation({
        mutationFn: (id: number) =>
            studentsApi.remove(id),

        onSuccess: () =>
            qc.invalidateQueries({
                queryKey: keys.all,
            }),
    });
}