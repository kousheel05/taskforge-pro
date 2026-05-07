const prisma =
  require("../config/prisma");


// CREATE TASK
exports.createTask = async (req, res) => {

  try {

    const {
      title,
      description,
      projectId,
      assignedToId,
      priority,
      dueDate
    } = req.body;

    const task =
      await prisma.task.create({

        data: {

          title,
          description,
          projectId,
          assignedToId,
          priority,
          dueDate

        }

      });

    res.status(201).json(task);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};


// GET TASKS
exports.getTasks = async (req, res) => {

  try {

    let tasks;

    // ADMIN → ALL TASKS
    if (req.user.role === "ADMIN") {

      tasks =
        await prisma.task.findMany({

          include: {

            project: true,

            assignedTo: true

          }

        });

    }

    // MEMBER → ONLY OWN TASKS
    else {

      tasks =
        await prisma.task.findMany({

          where: {

            assignedToId:
              req.user.id

          },

          include: {

            project: true,

            assignedTo: true

          }

        });

    }

    res.status(200).json(tasks);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};


// UPDATE TASK
exports.updateTask = async (req, res) => {

  try {

    const { id } = req.params;

    const task =
      await prisma.task.findUnique({

        where: { id }

      });

    if (!task) {

      return res.status(404).json({
        message: "Task not found"
      });

    }

    // MEMBER CAN UPDATE ONLY OWN TASK
    if (

      req.user.role !== "ADMIN" &&

      task.assignedToId !== req.user.id

    ) {

      return res.status(403).json({
        message: "Access denied"
      });

    }

    const updatedTask =
      await prisma.task.update({

        where: { id },

        data: req.body

      });

    res.status(200).json(updatedTask);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};


// DELETE TASK
exports.deleteTask = async (req, res) => {

  try {

    const { id } = req.params;

    await prisma.task.delete({

      where: { id }

    });

    res.status(200).json({
      message:
        "Task deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};