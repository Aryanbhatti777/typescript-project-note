import type{Request, Response} from 'express'
import type { Note } from '../types/note.type.js'
import noteDaoInstance from '../DAO/note.dao.js';
import { sendResponse } from '../utils/res.utils.js';

export const createNote = async (req: Request<{}, {}, Note>, res: Response) => {

    const { title, description } = req.body;

    const newNote = await noteDaoInstance.createNote({ title, description });

    sendResponse(res, 201, "Note created successfully", newNote);
    
    return;

} 

export const getNoteController = async (req: Request<{ id: string }, {}, {}>, res: Response) => {
    
    const id = req.params.id;

    const note = await noteDaoInstance.getNoteById(id);

    if (!note) {
        sendResponse(res, 404, "Note not found");
        return;
    }

    sendResponse(res, 200, "Note retrieved successfully", note)
}

// get all notes
export const getAllNotesController = async (req: Request, res: Response) => {
    const notes = await noteDaoInstance.getAllNotes();
    sendResponse(res, 200, "Notes retrieved successfully", notes);
};

// update note
export const updateNoteController = async (req: Request<{ id: string }, {}, Note>, res: Response) => {
    const id = req.params.id;
    const { title, description } = req.body;

    const updatedNote = await noteDaoInstance.updateNote(id, { title, description });

    if (!updatedNote) {
        sendResponse(res, 404, "Note not found");
        return;
    }

    sendResponse(res, 200, "Note updated successfully", updatedNote);
};

// delete note
export const deleteNoteController = async (req: Request<{ id: string }, {}, {}>, res: Response) => {
    const id = req.params.id;

    const deletedNote = await noteDaoInstance.deleteNote(id);

    if (!deletedNote) {
        sendResponse(res, 404, "Note not found");
        return;
    }

    sendResponse(res, 200, "Note deleted successfully", deletedNote);
};