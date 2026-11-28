import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, Link, useNavigate } from "react-router-dom";

const ShowListing = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [listing, setListing] = useState({});

  useEffect(() => {
    axios
      .get(`http://localhost:3000/listings/${id}`)
      .then((res) => setListing(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if(!listing){
    return <p>Loading....</p>;
  };

  const handleDelete = (id) => {
     axios
     .delete(`http://localhost:3000/listings/${id}`)
     .then(() => navigate(`/listings`))
     .catch((err) => console.error(err));
  };

  return (
    <> 
      <div className={`card`} style={{ width: "32rem", border: "none", margin:"0 auto", paddingTop:"2rem", paddingBottom:"2rem"}}>
        <h4 className="card-title">{listing.title}</h4>
        <img
          src={listing.image?.url}
          className={`card-img-top`}
          alt={listing.title}
          style={{ height: "21rem", width: "32rem", borderRadius: "1rem" }}
        />
        <br />
        <p>{listing.description}</p>
        <p>&#8377;{listing.price}/night</p>
        <p>{listing.country}</p>
        <p>{listing.location}</p>
        <div style={{display:"flex", flexWrap:"wrap"}}>
        <Link className="btn btn-primary" style={{width:"6rem"}} to={`/listings/${listing._id}/edit`}>Edit</Link>
        <button className="btn btn-danger" onClick={() => handleDelete(listing._id)} style={{width:"6rem", marginLeft:"2rem"}}>Delete</button>
        </div> 
      </div>
      
    </>
  );
};

export default ShowListing;
