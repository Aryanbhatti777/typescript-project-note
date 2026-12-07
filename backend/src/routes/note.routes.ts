import Router from 'express'
import { createNote, getNoteController } from '../controllers/note.controller.js';
import {asyncHandler} from '../utils/error.utils.js'

const noteRouter = Router();

noteRouter.post("/", asyncHandler(createNote))
noteRouter.get("/:id", asyncHandler<{id: string}>(getNoteController))

export default noteRouter;