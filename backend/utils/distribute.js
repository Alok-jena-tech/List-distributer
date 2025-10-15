const ListItem = require("../models/ListItem");

const distributeTasks = async (newTasks, agents, userId) => {
  try {
    // Step 1: Fetch existing tasks
    const existingTasks = await ListItem.find().lean();

    // Step 2: Determine last agent who got a task
    let lastAgentIndex = -1;
    if (existingTasks.length > 0) {
      const lastTask = existingTasks[existingTasks.length - 1];
      lastAgentIndex = agents.findIndex(
        (agent) => agent._id.toString() === lastTask.assignedTo?.toString()
      );
    }

    // Step 3: Distribute new tasks starting from next agent
    const distributedTasks = newTasks.map((task, i) => {
      const agentIndex = (lastAgentIndex + 1 + i) % agents.length;
      const assignedAgent = agents[agentIndex];

      return {
        ...task,
        assignedTo: assignedAgent._id,
        uploadedBy: userId,
      };
    });

    // Step 4: Optional logging for frontend or debugging
    const allTasks = [...existingTasks, ...distributedTasks];
    const distributionMap = {};
    agents.forEach((agent) => {
      distributionMap[agent._id] = { agentName: agent.name, tasks: [] };
    });

    allTasks.forEach((task) => {
      const id = task.assignedTo?.toString();
      if (distributionMap[id]) distributionMap[id].tasks.push(task.firstName);
    });

    console.log(" Round Robin Distribution (existing + new tasks):");
    for (const id in distributionMap) {
      console.log(`${distributionMap[id].agentName}: ${distributionMap[id].tasks.join(", ")}`);
    }

    // Step 5: Return ONLY new distributed tasks to insert in DB
    return distributedTasks;

  } catch (err) {
    console.error(" Error in distributeTasks:", err);
    throw err;
  }
};

module.exports = distributeTasks;
