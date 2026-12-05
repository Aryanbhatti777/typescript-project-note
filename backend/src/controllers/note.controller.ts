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