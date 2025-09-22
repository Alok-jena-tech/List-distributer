import { getAllAgentsData, getTasksByAgentId } from "../services/agentServices";
import AuthoContext from "./AuthoContext";
import { useEffect, useState, useCallback } from "react";

export default function AuthoProvider({ children }) {
  const [adminData, setAdminData] = useState(() => {
    return JSON.parse(localStorage.getItem("adminData")) || {};
  });

  const [token, setToken] = useState(() => {
    return JSON.parse(localStorage.getItem("token")) || null;
  });

  const [loading, setLoading] = useState(false);
  const [agents, setAgents] = useState([]);
  const [agentTasks, setAgentTasks] = useState([]);
  const fetchAgents = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getAllAgentsData();
      setAgents(response);
    } catch (error) {
      console.error("Error fetching agents:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAgents();
  }, [fetchAgents]);

  const getAgentTaskById = async (id) => {
    setLoading(true);

    try {
      const response = await getTasksByAgentId(id);
      setAgentTasks(response);
    } catch (error) {
      console.error("Error fetching get agent task", error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <AuthoContext.Provider
      value={{
        adminData,
        setAdminData,
        setToken,
        agents,
        getAgentTaskById,
        agentTasks,
        fetchAgents,
        loading,
        token,
      }}
    >
      {children}
    </AuthoContext.Provider>
  );
}
