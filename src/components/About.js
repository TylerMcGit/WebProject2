

const About = () => {
    return (
        <div id="background">
    <br/>
    <br/>
    <div className="about-section">
    <h1 style={{ color: 'white', marginLeft: '5%' }}>About Fitness Progressions</h1>
    <p style={{ marginLeft: '5%' }}>
      Fitness Progressions is a project designed to make <strong>calisthenics training</strong> clear and structured.
      It breaks down complex skills like muscle-ups and planches into simple, visual progressions that anyone can follow.
    </p>
    <hr />
    <p style={{ marginLeft: '5%' }}>
      This site was created by <strong>Tyler McFarland</strong>, a computer science student and calisthenics enthusiast. The goal is to inspire consistent improvement, one rep at a time, 
      and show that bodyweight training can build strength, discipline, and creativity.
    </p>
    <hr />
    <p style={{ marginLeft: '5%' }}>
      Whether you're just starting or mastering advanced moves, this platform helps you <strong>track, visualize, and stay motivated</strong>
      on your fitness journey.
    </p>
  </div>

    <div className="container"> 
        <footer className="py-3 my-4"> 
            <ul className="nav justify-content-center border-bottom pb-3 mb-3"> 
                <li className="nav-item">
                    <a href="https://imgur.com/L9HgZTE" target="_blank" className="nav-link px-2 text-white">Fitness Progressions</a>
                </li> 
                <li className="nav-item">
                    <a href="./about.html" target="_blank" className="nav-link px-2 text-white">About</a>
                </li> 
                <li className="nav-item">
                    <a className="nav-link px-2 text-white" href="https://www.youtube.com/watch?v=oHg5SJYRHA0">My Inspiration</a>
                </li>
            </ul> 
            <a href="mailto:tylermcfarland10@gmail.com" target="_blank"><p className="text-center text-white">tylermcfarland10@gmail.com</p></a>
        </footer> 
    </div>
    </div>
    );
}
export default About;