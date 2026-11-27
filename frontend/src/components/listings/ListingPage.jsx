import axios from "axios";
import { useState, useEffect } from "react";

const ListingPage = () => {
  const [listings, setAllListings] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/listings`)
      .then((res) => {
        setAllListings(res.data);
      })
      .catch((err) => console.error(err));
  }, []);
  return (
    <>
      <h3>All listings</h3>
      
        {listings.map((lists) => (
            <ul key={lists._id}>
              <li >{lists.title}</li>
            </ul>  
        ))}
      
    </>
  );
};

export default ListingPage;
