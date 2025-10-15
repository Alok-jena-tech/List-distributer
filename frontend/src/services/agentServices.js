import { fetchData } from "./api";


export const getAllAgentsData = async () => {
   const token=JSON.parse(localStorage.getItem("token"))
    if (!token) throw new Error("No token found");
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
   const token=JSON.parse(localStorage.getItem("token"))
    if (!token) throw new Error("No token found");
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
   const token=JSON.parse(localStorage.getItem("token"))
    if (!token) throw new Error("No token found");
  try {
    const response = await fetchData("agent", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
       Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    return response;
  } catch (error) {
    console.error("Error fatch....", error);
  }
};
