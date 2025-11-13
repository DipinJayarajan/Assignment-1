import { useEffect, useState } from 'react'

import './App.css'
import axios from 'axios';
import UserList from './Components/UserList';
import Loader from './Components/Loader/Loader';
// import Loader from './Components/Loader';

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await axios.get("https://jsonplaceholder.typicode.com/users", {
        headers: {
          "Cache-Control": "no-cache", 
        },
      });

      console.log("Axios response:", response);
      if (response.status === 200 || response.status === 304) {
        setData(response.data);
      }
    } catch (error) {
      console.error("Error fetching:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);
    


  return (
    <>
      <div className="App">
  
      {loading ? <Loader /> : <UserList users={data} />}
    </div>
    </>
  )
}

export default App
