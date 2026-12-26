import React from 'react';
import { useParams, Link } from 'react-router-dom';
import './BlogDetailPage.css';
const blogs = [
    {
        id: 1,
        title: "The Perils of Single-Use Plastic: A Threat to Human Health and to the Oceans",
        content: "In the modern day and age, single use plastic has become essential for people because of the ease and convenience, which is provided by single- use Plastic is a trap which the people of today are not ready to let go.The comfort of straws, grocery bags and other single - use plastic comes with a cost that is not only we have to pay but the environment pays with us...Understanding: Single Use Plastic Single- use plastics are items designed to be used once and discarded.They are typically made from low - density polyethylene(LDPE), which is non - biodegradable.This means they exist in the environment for hundreds of years.The rapid rise in the use of single - use plastics over the past few decades has led to an overwhelming amount of plastic waste, much of which ends up in our oceans. rivers, and lakes.",
        imageUrl: "https://www.wastechindia.com/wp-content/uploads/2024/06/ocean-2-1536x1024.jpg"
    },
    {
        id: 2,
        title: "Growing Demand for Plastic Scrap Buyers",
        content: "In recent years, the global demand for recycled plastics has witnessed an unprecedented surge, propelled by a growing awareness of environmental issues and the urgent need for sustainable material sources. This rising demand has spotlighted the crucial role of plastic scrap buyers, entities that stand at the forefront of bridging the gap between the availability of scrap plastic and its transformation into reusable materials. As industries across the globe intensify their efforts to reduce carbon foot prints and embrace circular economy principles, the importance of scrap plastic buyers has never been more pronounced. The surge in demand is not merely a trend but a reflection of a fundamental shift in how businesses and consumers view plastic waste.No longer seen as a disposal problem, plastic scrap is now valued for its potential to be repurposed and reintegrated into the production cycle.This paradigm shift has led to an increased need for reliable buyers of plastic scrap, who can ensure that this valuable resource is recycled and reused efficiently.Plastic scrap buyers play a pivotal role in this process, serving as the linchpin in the recycling ecosystem.They are not just purchasers but partners in sustainability, working closely with waste generators, municipalities, and recycling facilities to secure a steady supply of recyclable materials.Their expertise in identifying, sorting, and processing various types of plastic scrap makes them indispensable to there cycling chain, ensuring that materials are recycled according to the highest environmental standards.Moreover, the demand for scrap plastic buyers is also driven by regulatory pressures and consumer expectations.Governments around the world are implementing stricter waste management and recycling regulations, compelling industries to find sustainable solutions for plastic waste.Concurrently, consumers are increasingly favouring products made from recycled materials, further fuelling the demand for recycled plastics and, by extension, for the buyers who facilitate their availability. The role of plastic scrap buyers is multifaceted, encompassing not just the acquisition of plastic waste but also its transformation into a resource that feeds back into the economy.Their work supports the creation of a circular economy, where the value of products and materials is maintained for as long as possible, waste is minimised, and resources are conserved.As the demand for recycled plastics continues to grow, the significance of scrap plastic buyers in achieving these sustainability goals becomes ever more evident, marking them as key players in the global effort to foster a greener, more sustainable future.",
        imageUrl: "https://www.thestatesman.com/wp-content/uploads/2019/03/plastic.jpg"
    },
    {
        id: 3,
        title: "Paper Waste Recycling",
        content: <>Recycling is the cornerstone of waste paper management for businesses. Many companies have recognised the potential benefits of recycling, not just from an environmental standpoint, but also in terms of cost savings. Waste paper recycling allows businesses to convert their paper waste into reusable material. This not only reduces the demand for virgin paper, decreasing deforestation, but also means businesses can potentially recoup some of their expenses by selling the recycled paper. Moreover, with dedicated waste paper recycling facilities, businesses can ensure that their waste is processed efficiently, supporting a circular economy. Recycling paper waste is a methodical process designed to convert discarded paper into usable raw materials.For businesses that generate significant amounts of paper waste, understanding this process can be enlightening and serves as a testament to the importance of responsible waste management.,<br /> 1. Collection and Transportation: Initially, businesses gather paper waste and segregate it from other types of waste.This segregated waste is then transported to dedicated recycling facilities.The quality of paper collected plays a pivotal role in the recycling process, so businesses are encouraged to ensure minimal contamination.<br />2. Sorting and Grading: Upon reaching the recycling facility, the paper waste is sorted based on its type and quality.Common categories include newspapers, corrugated boxes, magazines, and office paper.Each type has a different fibre length, affecting its recycling potential.<br />3. Pulping: The sorted paper is then subjected to a pulping process.It’s mixed with water and chemicals, turning it into a slurry- like consistency.This pulp contains individual paper fibres, along with ink and other unwanted elements.<br />4. De - inking: To ensure the recycled paper’s quality, the pulp undergoes a de - inking process.This involves removing the ink, glue, and other contaminants from the pulp, usually through a combination of chemicals, air bubbles, and washing.<br />5. Refining and Bleaching: The cleaned pulp is then refined, which involves further breaking down the fibres to prepare them for the paper - making process.If the goal is to produce white paper, the pulp might also be bleached using hydrogen peroxide or other environmentally-friendly chemicals.<br />6. Paper Formation: The refined pulp is then spread onto large screens, allowing the water to drain and the paper fibres to bond.As the water drains, these fibres intertwine, forming sheets of paper.<br />7. Rolling and Drying: The sheets are then passed through large heated rollers to remove any remaining moisture, resulting in the formation of rolls of paper.<br />8. Cutting and Packaging: Finally, these rolls are cut into desired sizes, packaged, and are ready to be sent back into the commercial worldFor businesses, knowing this intricate process underscores the importance of recycling.It’s not just about environmental responsibility; it’s about understanding the journey of waste paper as it’s transformed back into a valuable resource.</>,
        imageUrl: "https://www.wastetrade.com/wp-content/uploads/2023/11/newspaper-recycling.jpg"
    },
    {
        id: 4,
        title: "Smart waste systems for cities",
        content: "Smart waste systems are enhancing the efficiency of urban waste management, offering a more effective approach to waste collection and disposal. These systems use sensors and technology to monitor waste levels in bins, allowing for timely collection and optimised routes for garbage trucks. By leveraging real-time data and analytics, cities can reduce operational costs, improve sustainability, and enhance overall urban cleanliness. Additionally, smart waste systems help prevent issues such as overflowing bins, littering, and illegal dumping, creating a healthier and more pleasant environment for residents and visitors.One of the key benefits of smart waste systems is their contribution to a circular economy by promoting waste reduction, recycling, and resource recovery.By accurately measuring waste generation and composition, cities can implement targeted strategies to increase recycling rates and minimise landfill waste.This can lead to significant environmental benefits, such as reduced greenhouse gas emissions and conservation of natural resources.As cities across the UK continue to address the challenges of urban waste management, smart waste systems present a promising solution for creating cleaner, greener, and more sustainable communities.Urban waste management technology has seen significant advancements, offering novel solutions to the growing challenge of handling large volumes of waste in metropolitan areas.One prominent innovation is waste- to - energy systems, which convert solid waste into electricity or heat.These systems provide a sustainable method of waste disposal while also reducing reliance on fossil fuels for energy production.Additionally, the introduction of smart waste collection bins, equipped with sensors and GPS tracking, has revolutionised traditional waste management practices.These smart bins optimise collection routes, reduce operational costs, and enhance the efficiency of waste disposal processes in urban environments. Moreover, advancements in recycling technologies have significantly reduced the environmental impact of urban waste.Modern recycling facilities can now more effectively separate and process various types of recyclable materials, leading to increased recycling rates and a reduction in landfill - bound waste.The development of anaerobic digestion technology, which converts organic waste into biogas and fertiliser, provides a sustainable solution for managing food waste in cities.These technological innovations not only contribute to cleaner urban environments but also support the achievement of sustainable development goals for cities worldwide.",
        imageUrl: "https://th.bing.com/th/id/OIP.-FasdcbfwElB-I6Q45uiUwHaFG?rs=1&pid=ImgDetMain.jpg"
    },
    {
        id: 5,
        title: "India generates highest plastic pollution in world: what a new study found",
        content: "India contributes to a fifth of global plastic pollution, a study published in the journal Nature last week found.India burns roughly 5.8 million tonnes(mt) of plastic each year, and releases another 3.5 mt of plastics into the environment(land, air, water) as debris.Cumulatively, India contributes to 9.3 mt of plastic pollution in the world annually, significantly more than the countries next in this list — Nigeria(3.5 mt), Indonesia(3.4 mt) and China(2.8 mt) — and exceeding previous estimates.Problem of ‘unmanaged’ wasteThe study, carried out by University of Leeds researchers Joshua W Cottom, Ed Cook, and Costas A Velis, estimated that around 251 mt of plastic waste is produced every year, enough to fill up roughly 200,000 Olympic sized swimming pools.Roughly a fifth of this waste — 52.1 mt — is “emitted” into the environment, unmanaged.Of the unmanaged waste, roughly 43% or 22.2 mt is the form of unburned debris and the rest, some 29.9 mt, is burnt either in dumpsites or locally.In fact, approximately 69% (or 35.7 mt per year) of the world’s plastic pollution comes from 20 nations, none of which are High Income Countries (those with a gross national income per capita of $13,846 or more, according to the World Bank). This is despite these HICs — which are all in the so-called Global North — having higher plastic waste generation rates than countries in the South. Not a single HIC is “ranked in the top 90 polluters, because most have 100% collection coverage and controlled disposal,” the study said.",
        imageUrl: "https://images.indianexpress.com/2024/09/plastic.jpg?w=640.jpg"
    },
    {
        id: 6,
        title: "Solid waste management practices discussed",
        content: "Project Hilldaari, an initiative supported by Nestlé India, and the Palampur Municipal Corporation organised a stakeholder engagement ceremony on Tuesday to focus on strengthening solid waste management strategies. The event held at Hotel Sarovar Portico aimed at enhancing waste management practices in the city with the help of collaborative efforts and promoting youth participation.The event was attended by Kangra Deputy Commissioner Hemraj Bairwa, SDM Palampur Netra Meti, Municipal Commissioner Dr Ashish Sharma.MC councillors, senior administrative officials, sanitation workers, and representatives from various social organisations were also present.Project Hilldaari, in collaboration with Plan Foundation and technical partner Recity Network, is committed to fostering cleanliness, collective action, and citizen participation across seven major tourist cities in India - Mussoorie, Dalhousie, Mahabaleshwar, Munnar, Ponda, Darjeeling, and Palampur.The project’s primary goal is to establish these cities as some of the cleanest in India.,Speaking at the event, Dr Ashish Sharma, Municipal Commissioner, Palampur, remarked, “The contribution of sanitation workers and the residents of the city is crucial in keeping Palampur clean.We are fortunate to have a project like Hilldaari, which is actively working towards making Palampur cleaner and enhancing the well- being of our sanitation workers.Akhilesh Bakshi from Hilldaari Palampur shared, “We have empowered over 2, 972 waste management professionals.We are confident that with the continued support of local citizens, institutions, and Palampur Municipal Corporation, we will achieve similar success here.",
        imageUrl: "https://www.tribuneindia.com/sortd-service/imaginary/v22-01/jpg/large/high?url=dGhldHJpYnVuZS1zb3J0ZC1wcm8tcHJvZC1zb3J0ZC9tZWRpYTExNDAzZTgwLTg2YWEtMTFlZi04YTBkLWIzMzdmNjgxZjg3My5qcGc=.jpg"
    },
    {
        id: 7,
        title: "India’s plastic crisis: The hidden emissions choking the country",
        content: "E-waste is growing exponentially in India, and improper disposal has serious environmental effects...",
        imageUrl: "https://example.com/e-waste.jpg"
    },
    {
        id: 8,
        title: "Electronic Waste: Challenges and Solutions",
        content: "E-waste is growing exponentially in India, and improper disposal has serious environmental effects...",
        imageUrl: "https://example.com/e-waste.jpg"
    },
];

const BlogDetailPage = () => {
    const { id } = useParams();
    const blog = blogs.find(b => b.id === parseInt(id));

    if (!blog) {
        return <h2>Blog not found</h2>;
    }

    return (
        <div className="blog-detail-page">
            <h1>{blog.title}</h1>
            <img src={blog.imageUrl} alt={blog.title} className="blog-detail-image" />
            <p>{blog.content}</p>
            <div className="blog-detail-actions">
                <Link to="/blog" className="back-button">Back to Blog List</Link>
                <Link to="/" className="btn-secondary">Back to Home</Link>
            </div>
        </div>
    );
};

export default BlogDetailPage;
