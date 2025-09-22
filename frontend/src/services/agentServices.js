import { fetchData } from "./api";

    const token = JSON.parse(localStorage.getItem("token")); 

export const getAllAgentsData = async () => {
  try {
    const response = await fetchData("agent", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`, 
      },
    });
    return response;
  } catch (error) {
    console.error("Error fetching agents:", error);
  }
};

export const getTasksByAgentId=async(id)=>{
  try{
    const response = await fetchData(`agent/task/${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`, 
      },
    });
    return response;
  }catch(error){
    console.log("Error fetching tasks by agent id",error)
  }
}

export const createNewAgent = async (data) => {
  try {
    const response = await fetchData("agent", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization:`Bearer ${token}`
      },
      body: JSON.stringify(data),
    });

    return response;
  } catch (error) {
    console.error("Error fatch....", error);
  }
};
