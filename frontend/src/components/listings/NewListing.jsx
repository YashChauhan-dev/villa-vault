import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
const NewListing = () => {
  const [newListing, setNewListing] = useState({
    title: "",
    description: "",
    image: { url: "" },
    price: "",
    location: "",
    country: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "url") {
      setNewListing((pre) => ({ ...pre, image: { ...pre.image, url: value } }));
    } else {
      setNewListing((pre) => ({ ...pre, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`http://localhost:3000/listings`, newListing);
      navigate(`/listings`);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <h3>Create a new Listing</h3>
      <form onSubmit={handleSubmit}>
        <div style={{ margin: "3rem 6rem 6rem 6rem" }}>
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
              value={newListing.title}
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
              value={newListing.description}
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
              value={newListing.image.url}
              onChange={handleChange}
              required
            />
          </div>

          <div className="row">
            <div className="col">
              <input
                type="text"
                className="form-control"
                placeholder="Enter price here &#8377;"
                name="price"
                value={newListing.price}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col">
              <input
                type="text"
                className="form-control"
                placeholder="Enter Country name here"
                aria-label="Last name"
                name="country"
                value={newListing.country}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col">
              <input
                type="text"
                className="form-control"
                placeholder="Enter Location here"
                name="location"
                value={newListing.location}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <br />
          <button className="btn btn-primary">Submit</button>
        </div>
      </form>
    </>
  );
};

export default NewListing;
