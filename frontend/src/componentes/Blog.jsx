import { Link, useNavigate } from 'react-router-dom';
import './blog.css';

const blogs = [
  {
    id: 1,
    title: "The Perils of Single-Use Plastic: A Threat to Human Health and to the Oceans.",
    content: "Waste segregation is the first step in the proper management of waste. In India, only 30% of waste is segregated...",
    imageUrl: "https://example.com/waste-segregation.jpg"
  },
  {
    id: 2,
    title: "Growing Demand for Plastic Scrap Buyers",
    content: "India faces a serious issue of plastic pollution, with millions of tons generated every year...",
    imageUrl: "https://example.com/plastic-waste.jpg"
  },
  {
    id: 3,
    title: "Paper Waste Recycling",
    content: "Recycling plays an important role in reducing the waste that ends up in landfills...",
    imageUrl: "https://example.com/recycling.jpg"
  },
  {
    id: 4,
    title: "Smart waste systems for cities",
    content: "E-waste is growing exponentially in India, and improper disposal has serious environmental effects...",
    imageUrl: "https://example.com/e-waste.jpg"
  },
  {
    id: 5,
    title: "India generates highest plastic pollution in world: what a new study found",
    content: "Composting is a sustainable way to manage organic waste, and it's becoming increasingly popular in Indian households...",
    imageUrl: "https://images.indianexpress.com/2024/09/plastic.jpg?w=640.jpg"
  },
  {
    id: 6,
    title: "Solid waste management practices discussed",
    content: "Composting is a sustainable way to manage organic waste, and it's becoming increasingly popular in Indian households...",
    imageUrl: "https://images.indianexpress.com/2024/09/plastic.jpg?w=640.jpg"
  },
  {
    id: 7,
    title: "India’s plastic crisis: The hidden emissions choking the country",
    content: "Composting is a sustainable way to manage organic waste, and it's becoming increasingly popular in Indian households...",
    imageUrl: "https://example.com/composting.jpg"
  },
  {
    id: 8,
    title: "Composting: Turning Waste into Valuable Resources",
    content: "Composting is a sustainable way to manage organic waste, and it's becoming increasingly popular in Indian households...",
    imageUrl: "https://example.com/composting.jpg"
  }
];

const BlogPage = () => {
  const navigate = useNavigate();
  return (
    <div className="blog-page">
      <div className="blog-header">
        <h1>Waste Management Blogs in India</h1>
        <button type="button" className="btn-secondary" onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>
      <div className="blog-cards">
        {blogs.map(blog => (
          <div key={blog.id} className="blog-card">
            <h2>{blog.title}</h2>
            <Link to={`/blog/${blog.id}`} className="read-more-link">Read More</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogPage;
