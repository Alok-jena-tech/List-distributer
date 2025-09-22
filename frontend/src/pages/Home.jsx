import React, { useContext } from "react";
import styles from "./home.module.css";
import AuthoContext from "../contexts/AuthoContext";
import { useState } from "react";
import { createNewAgent } from "../services/agentServices";
import { toast } from "sonner";
toast;
const Home = () => {
  const { loading, agents, getAgentTaskById, agentTasks, fetchAgents } =
    useContext(AuthoContext);
  const [showModal, setShowModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newAgent, setNewAgent] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
  });

  const handleViewTasks = () => {
    setShowModal(!showModal);
  };

  const handleAddAgent = async (e) => {
    e.preventDefault();
    if (
      !newAgent.name ||
      !newAgent.email ||
      !newAgent.mobile ||
      !newAgent.password
    ) {
      toast.error("fill all the fields");
      return;
    }
    try {
      const response = await createNewAgent(newAgent);
      if (response.status === 200) {
        fetchAgents();

        toast.success(response.message);
      } else {
        toast.error(response.message);
      }
      setShowAddModal(false);
      setNewAgent({ name: "", email: "", mobile: "", password: "" });
    } catch (error) {
      toast.error(error);
    }
  };
  if (loading) return <>Loading...</>;
  return (
    <div className={styles.container}>
      <div className={styles.headerRow}>
        <h2 className={styles.heading}>Agents Data Table</h2>
        <button className={styles.addBtn} onClick={() => setShowAddModal(true)}>
          Add New Agent
        </button>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead className={styles.thead}>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone Number</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {agents.length > 0 ? (
              agents.map((item) => (
                <tr key={item._id} className={styles.row}>
                  <td className={styles.boldText}>{item?.name}</td>
                  <td>{item?.email}</td>
                  <td>{item?.mobile}</td>
                  <td>
                    <button
                      className={styles.viewBtn}
                      onClick={() => {
                        getAgentTaskById(item._id);
                        handleViewTasks();
                      }}
                    >
                      View Tasks
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className={styles.noData}>
                  No records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {showModal && (
        <div className={styles.modalBackdrop}>
          <div className={styles.modal}>
            <h3>Tasks Assigned</h3>
            <button
              className={styles.closeBtn}
              onClick={() => setShowModal(false)}
            >
              X
            </button>
            {agentTasks.length > 0 ? (
              <table className={styles.taskTable}>
                <thead>
                  <tr>
                    <th>FirstName</th>
                    <th>Phone</th>
                    <th>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {agentTasks?.map((task) => (
                    <tr key={task._id}>
                      <td>{task.firstName}</td>
                      <td>{task.phone}</td>
                      <td>{task.notes || "N/A"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>No tasks found for this agent.</p>
            )}
          </div>
        </div>
      )}
      {/* Add Agent Modal */}
      {showAddModal && (
        <div className={styles.modalBackdrop}>
          <div className={styles.modal}>
            <h3>Add New Agent</h3>
            <button
              className={styles.closeBtn}
              onClick={() => setShowAddModal(false)}
            >
              X
            </button>
            <form onSubmit={handleAddAgent} className={styles.form}>
              <label>
                Name:
                <input
                  type="text"
                  name="name"
                  value={newAgent.name}
                  onChange={(e) =>
                    setNewAgent({ ...newAgent, name: e.target.value })
                  }
                  required
                />
              </label>
              <label>
                Email:
                <input
                  type="email"
                  name="email"
                  value={newAgent.email}
                  onChange={(e) =>
                    setNewAgent({ ...newAgent, email: e.target.value })
                  }
                  required
                />
              </label>
              <label>
                Mobile:
                <input
                  type="text"
                  name="mobile"
                  value={newAgent.mobile}
                  onChange={(e) =>
                    setNewAgent({ ...newAgent, mobile: e.target.value })
                  }
                  required
                />
              </label>
              <label>
                Password:
                <input
                  type="password"
                  name="password"
                  value={newAgent.password}
                  onChange={(e) =>
                    setNewAgent({ ...newAgent, password: e.target.value })
                  }
                  required
                />
              </label>
              <button type="submit" className={styles.submitBtn}>
                Add Agent
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
