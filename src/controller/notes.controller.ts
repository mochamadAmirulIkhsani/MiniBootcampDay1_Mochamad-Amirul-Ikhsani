import { Request, Response } from "express";
import { request } from "http";
import { notesAll } from "../services/notes.service";


export const getNotes = (request: Request, res: Response) => {
    const data = notesAll()
    res.status(200).json({
        message: "success",
        data
    })
}

export const storeNotes = (request: Request, res: Response) => {
    const json = request.body
    res.status(201).json({
        message: "success",
        data: json
    })
}
