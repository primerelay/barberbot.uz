import { Router } from 'express';
import { listNotes, createNote, deleteNote } from '../controllers/note.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validateSalonAccess } from '../middleware/salon.middleware';
import { validateBody } from '../middleware/validate.middleware';
import { createNoteSchema } from '@barberbot/validators';

export const noteRouter = Router({ mergeParams: true });

noteRouter.use(authenticate);
noteRouter.use(validateSalonAccess);

noteRouter.get('/', listNotes);
noteRouter.post('/', validateBody(createNoteSchema), createNote);
noteRouter.delete('/:id', deleteNote);
