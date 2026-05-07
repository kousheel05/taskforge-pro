const prisma =
  require("../config/prisma");


exports.getDashboardStats =
  async (req, res) => {

    try {

      const totalProjects =
        await prisma.project.count();

      const totalTasks =
        await prisma.task.count();

      const completedTasks =
        await prisma.task.count({

          where: {
            status: "COMPLETED"
          }

        });

      const pendingTasks =
        await prisma.task.count({

          where: {

            NOT: {

              status: "COMPLETED"

            }

          }

        });

      // OVERDUE
      const overdueTasks =
        await prisma.task.count({

          where: {

            dueDate: {

              lt: new Date()

            },

            NOT: {

              status: "COMPLETED"

            }

          }

        });

      res.status(200).json({

        totalProjects,
        totalTasks,
        completedTasks,
        pendingTasks,
        overdueTasks

      });

    } catch (error) {

      res.status(500).json({
        message: error.message
      });

    }
};