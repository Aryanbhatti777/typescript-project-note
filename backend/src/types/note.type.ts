import type { HydratedDocument, InferSchemaType } from 'mongoose'
import { noteSchema } from '../models/note.model.js'

export type Note = InferSchemaType<typeof noteSchema>;
export type NoteDocument = HydratedDocument<Note>;