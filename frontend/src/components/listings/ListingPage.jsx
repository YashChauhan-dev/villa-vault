import styles from './ListingPage.module.css';
import axios from "axios";
import {Link} from "react-router-dom";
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
      <Link className="btn btn-primary" to={`/listings/new`}>Create new listing</Link>

      <div style={{display:"flex", flexWrap:"wrap", gap:"3rem", justifyContent:"center"}}>
        {listings?.map((list) => (
            <Link key={list._id} to={`/listings/${list._id}`}  className="text-decoration-none">
          <div className={`card ${styles.listCard}`} style={{ width: "22rem", border:"none"}}>
            <img
              src={list.image.url}
              className={`card-img-top ${styles.cardImage}`}
              alt={list.title}
              style={{ height: "16rem", width: "22rem" , borderRadius:"1rem"}}
            />
            <br />
              <h6 className="card-title">{list.title}</h6>
              <p>&#8377;{list.price}/night</p>
            
          </div>
          </Link>
        ))}
      </div>
    </>
  );
};

export default ListingPage;
