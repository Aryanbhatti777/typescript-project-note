import noteModel from "../models/note.model.js";
import type NoteModel from "../models/note.model.js";
import type { NoteDocument, Note } from "../types/note.type.js";

class NoteDao {
  private noteModel: typeof NoteModel;

  constructor(model: typeof NoteModel) {
    this.noteModel = model;
  }

  async createNote(note: Note): Promise<NoteDocument> {
    const newNote = await this.noteModel.create(note);
    return newNote;
    }
    
    async getNoteById(id: String): Promise<NoteDocument | null>{
        const note = await this.noteModel.findById(id);
        return note;
    }

    async getAllNotes(): Promise<NoteDocument[]>{
        const notes = this.noteModel.find();
        return notes;
  }
  
  async updateNote(id: String, note: Note): Promise<NoteDocument | null>{
    const updatedNote = await this.noteModel.findByIdAndUpdate(id, note, { new: true });
    return updatedNote;
  }

  async deleteNote(id: String): Promise<NoteDocument | null>{
    const deletedNote = await this.noteModel.findByIdAndDelete(id);
    return deletedNote;
  }
}

const noteDaoInstance = new NoteDao(noteModel);
export default noteDaoInstance;