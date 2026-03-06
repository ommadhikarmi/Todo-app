
import express from 'express';
import{
    create_todo,
    get_all_todo,
    update_todo,
    delete_todo,
    search_todo,
    mark_as_done_undone,
    archive_todo,

}from '../Controller/todocontroller.js';

const router = express.Router();

// ----- create todo --------
router.post('/', create_todo);

// -----get all todo -------
router.get("/",get_all_todo);

//---- update todo by id ------
router.put("/:id",update_todo);

// --- delete todo by id -----
router.delete("/:id",delete_todo);

// ----- search todo by name ----
router.get("/search",search_todo);

//----- mark as done/undone -----
router.patch("/mark/:id", mark_as_done_undone);

//--------- archive todo by id -------
router.patch("/archive/:id", archive_todo);

export default router;
