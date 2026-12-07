import Router from 'express'
import { createNote } from '../controllers/note.controller.js';
import {asyncHandler} from '../utils/error.utils.js'

const noteRouter = Router();

noteRouter.post("/", asyncHandler(createNote))

export default noteRouter;