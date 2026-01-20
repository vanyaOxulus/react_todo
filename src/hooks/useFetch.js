import axios from "axios";
import { useEffect, useState } from "react"

axios.defaults.baseURL = "http://localhost:3030/";

export const useFetch = (url) => {
  const [data, SetData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  

  const fetchData = async () => {
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const respons = await axios.get(url);
      SetData(respons.data);
      
    } catch (error) {
      console.warn('something went wrong');
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
    
  };

  useEffect(() => {
    fetchData()
  }, []);
  
  return {data, isLoading, error}
}