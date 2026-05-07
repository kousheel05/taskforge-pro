const prisma =
  require("../config/prisma");


// GET USERS
exports.getUsers = async (
  req,
  res
) => {

  try {

    const users =
      await prisma.user.findMany({

        select: {

          id: true,
          name: true,
          email: true,
          role: true

        }

      });

    res.status(200).json(users);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};