import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const EditListing = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [editListing, setEditListing] = useState({});

  useEffect(() => {
    axios
      .get(`http://localhost:3000/listings/${id}`)
      .then((res) => setEditListing(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "url") {
      setEditListing((pre) => ({
        ...pre,
        image: { ...pre.image, url: value },
      }));
    } else {
      setEditListing((pre) => ({ ...pre, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
    .patch(`http://localhost:3000/listings/${id}`, editListing)
    .then(() => navigate(`/listings/${id}`))
    .catch((err) => console.error(err));
  };

  if(!editListing.image){
    return <p>loading....</p>;
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="row-3 mb-5">
            <div className="col-8 offset-2">
          <div className="mb-3">
            <label htmlFor="title" className="form-label">
              Title:
            </label>
            <input
              type="text"
              className="form-control"
              id="title"
              placeholder="Enter title"
              name="title"
              value={editListing.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="description" className="form-label">
              Description:
            </label>
            <textarea
              className="form-control"
              id="description"
              rows="3"
              name="description"
              value={editListing.description}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <div className="mb-3">
            <label htmlFor="imageUrl" className="form-label">
              Image Url:
            </label>
            <input
              type="text"
              className="form-control"
              id="imageUrl"
              placeholder="Paste Image Url here"
              name="url"
              value={editListing.image.url}
              onChange={handleChange}
              required
            />
          </div>

          <div className="row">
            <div className="col-3">
              <input
                type="text"
                className="form-control"
                placeholder="Enter price here &#8377;"
                name="price"
                value={editListing.price}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-3">
              <input
                type="text"
                className="form-control"
                placeholder="Enter Country name here"
                aria-label="Last name"
                name="country"
                value={editListing.country}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-3">
              <input
                type="text"
                className="form-control"
                placeholder="Enter Location here"
                name="location"
                value={editListing.location}
                onChange={handleChange}
                required
              />
            </div>
            <button className="btn btn-primary col-1">Submit</button>
          </div>
        </div>
        </div>
      </form>
    </>
  );
};

export default EditListing;
