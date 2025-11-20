function Projects(){
    return(
        <section id="projects">
        <div className="projects">
            <h1>Projects</h1>
            <h3>Project Title: Weather Dashboard</h3>
            <nav>
               
                <li>The Weather Dashboard is a simple and responsive web application built using React + Vite. It allows users to search for any city and instantly view real-time weather details using the OpenWeather API.
                </li>
                <h3>Features</h3>
                <li>🌍 City Search – Get weather details for any location</li>
                <li>🌡️ Temperature, Humidity, Wind Speed</li>
                <li>⛅ Weather Condition & Icon Display</li>
                <h3>Tech Stack</h3>
                <p>React.js, Vite, bootstrap 5, OpenWeather API, Axios.</p>
            </nav>
        </div>
        </section>
    );
};

export default Projects;