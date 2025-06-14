import { notes, NotesType } from "../models/notes";
import prisma from "../config/database";

export const notesAll = async (): Promise<NotesType[]> => {
    const notes = await prisma.notes.findMany({
    select: {
        id: true,
        title: true,
        content: true,
    }

    })
    return notes
};


export const noteById = async (id: string): Promise<NotesType | null> => {
    const note = await prisma.notes.findUnique({
        where: {
            id: id
        },
        select: {
            id: true,
            title: true,
            content: true,
        }
    })
    return note
};