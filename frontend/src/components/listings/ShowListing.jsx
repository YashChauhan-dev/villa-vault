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
      <div className={`card`} style={{ width: "30rem", border: "none", margin:"0 auto", paddingBottom:"2rem"}}>
        <h4 className="card-title">{listing.title}</h4>
        <img
          src={listing.image?.url}
          className={`card-img-top`}
          alt={listing.title}
          style={{ height: "15rem", width: "30rem", borderRadius: "1rem" }}
        />
        <br />
        <p>{listing.description}</p>
        <p style={{lineHeight:"1"}}>&#8377;{listing.price}/night</p>
        <p style={{lineHeight:"1"}}>{listing.country}</p>
        <p style={{lineHeight:"1"}}>{listing.location}</p>
        <div style={{display:"flex", flexWrap:"wrap"}}>
        <Link className="btn btn-primary" style={{width:"6rem"}} to={`/listings/${listing._id}/edit`}>Edit</Link>
        <button className="btn btn-danger" onClick={() => handleDelete(listing._id)} style={{width:"6rem", marginLeft:"2rem"}}>Delete</button>
        </div> 
      </div>
      
    </>
  );
};

export default ShowListing;
