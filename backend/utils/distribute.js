const ListItem = require("../models/ListItem");

const distributeTasks = async (tasks, agents, userId) => {
  // fetch all existing tasks from DB
  const existingTasks = await ListItem.find()
    .select("firstName phone notes -_id")
    .lean();
  // merge new + existing
  const allTasks = [...existingTasks, ...tasks];
  // clear DB
  await ListItem.deleteMany({});

  // redistribute
  let distributed = [];

  allTasks.forEach((task, index) => {
    const agentIndex = index % agents.length;
    distributed.push({
      ...task,
      assignedTo: agents[agentIndex]._id,
      uploadedBy: userId,
    });
  });

  return distributed;
};
module.exports = distributeTasks;
