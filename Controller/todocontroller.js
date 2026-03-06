import todoModel from "../Model/todomodel.js";

// --------- create todo -----------
export const create_todo = async (req, resp) => {
  try {
    const todos = await todoModel.create(req.body);
    return resp.status(201).send({
      message: "todo is created",
      success: true,
      data: todos,
    });
  } catch (error) {
    return resp.status(500).send({
      message: "something went wrong",
      success: false,
      info: error.message,
    });
  }
};

// ---------- get all todos -------------

export const get_all_todo = async (req, resp) => {
  try {
    //--------get page and limit from query params-------
    let { page = 1, limit = 10 } = req.query;
    //-------convert to number-----
    page = parseInt(page);
    limit = parseInt(limit);
    //-----document to skip-------
    const skip = (page - 1) * limit;
    // ------- fetch todos with pagination -------
    const todos = await todoModel.find({archived: false}).skip(skip).limit(limit);
    // ----- total count of todos --------
    const total = await todoModel.countDocuments({archived: false});
    const totalPages = Math.ceil(total / limit);
    return resp.status(200).send({
      message: "All todos data is fetch",
      success: true,
      data: todos,
      pagination: {
        total,
        page,
        limit,
        totalPages,
      },
    });
  } catch (error) {
    return resp.status(500).send({
      message: "something went wrong",
      success: false,
      info: error.message,
    });
  }
};

//---------update todo by id ----------
export const update_todo = async (req, resp) => {
  try {
    const id = req.params.id;
    const body = { ...req.body };
    const todos = await todoModel.findByIdAndUpdate(id, body, { new: true });
    if (!todos) {
      return resp.status(404).send({
        message: "todo not found",
        success: false,
      });
    } else {
      return resp.status(200).send({
        message: "todo is updated",
        success: true,
        data: todos,
      });
    }
  } catch (error) {
    return resp.status(500).send({
      message: "something went wrong",
      success: false,
      info: error.message,
    });
  }
};

//-------delete todos by id --------
export const delete_todo = async (req, resp) => {
  try {
    const id = req.params.id;
    const todos = await todoModel.findByIdAndDelete(id);
    if (!todos) {
      return resp.status(404).send({
        message: "todo not found",
        success: false,
      });
    } else {
      return resp.status(200).send({
        message: "todo is deleted",
        success: true,
        data: todos,
      });
    }
  } catch (error) {
    return resp.status(500).send({
      message: "something went wrong",
      success: false,
      info: error.message,
    });
  }
};

//-------get todos by name ----------
export const search_todo = async (req, resp) => {
  try {
    const query = req.query.q;
    let { page = 1, limit = 10 } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);
    const skip = (page - 1) * limit;
    const todos = await todoModel
      .find({
        title: { $regex: query, $options: "i" },
        archived: false,
      })
      .skip(skip)
      .limit(limit);

    const total = await todoModel.countDocuments({
      title: { $regex: query, $options: "i" },
      archived: false,
    });
    const totalPages = Math.ceil(total / limit);
    if (todos.length === 0) {
      return resp.status(200).send({
        message: "no matching todos found",
        success: false,
        data: [],
      });
    } else {
      return resp.status(200).send({
        message: "matching todos found",
        success: true,
        data: todos,
        pagination: { page, limit, totalPages, total },
      });
    }
  } catch (error) {
    return resp.status(500).send({
      message: "something went wrong",
      success: false,
      info: error.message,
    });
  }
};

//--------mark as done and undone----------toggle
export const mark_as_done_undone = async (req, resp) => {
  try {
    const id = req.params.id;
    const todo = await todoModel.findById(id);
    if (!todo) {
      return resp.status(404).send({
        message: "todo not found",
      });
    }
    todo.completed = !todo.completed;
    await todo.save();

    return resp.status(200).send({
      message: "todo status is updated",
      success: true,
      data: todo,
    });
  } catch (error) {
    return resp.status(500).send({
      message: "something went wrong",
      success: false,
      info: error.message,
    });
  }
};

// -------- archive todo ----------
export const archive_todo = async (req, resp) => {
  try {
    const id = req.params.id;
    const todos = await todoModel.findByIdAndUpdate(id,
        {archived: true},
        { new: true });
    if (!todos) {
      return resp.status(404).send({
        message: "todo not found",
        success: false,
      });
    } else {
      return resp.status(200).send({
        message: "todo is archived successfully",
        success: true,
        data: todos,
      });
    }
  } catch (error) {
    return resp.status(500).send({
      message: "something went wrong",
      success: false,
      info: error.message,
    });
  }
};

