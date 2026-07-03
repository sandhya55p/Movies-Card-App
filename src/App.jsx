import React from 'react'
import MovieCard from './Components/MovieCard'
import './App.css';

const App = () => {
  return (
    <div className="movies-container">

      <MovieCard
        movieName="Alice in Borderland"
        actors="Kento Yamazaki, Tao Tsuchiya"
        releaseDate="10 December 2020"
        description="Players are trapped in an abandoned Tokyo and forced to participate in deadly survival games."
        rating="8.2"
        poster="https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p18829068_b_v8_aa.jpg"
        trailer="https://www.youtube.com/watch?v=49_44FFKZ1M"
      />

      <MovieCard
        movieName="Squid Game"
        actors="Lee Jung-jae, Park Hae-soo"
        releaseDate="17 September 2021"
        description="Hundreds of contestants risk their lives in deadly childhood games for a huge cash prize."
        rating="8.0"
        poster="https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p20492218_b_v8_ae.jpg"
        trailer="https://www.youtube.com/watch?v=oqxAJKy0ii4"
      />

      <MovieCard
        movieName="Dark"
        actors="Louis Hofmann, Lisa Vicari"
        releaseDate="1 December 2017"
        description="A mystery involving missing children, time travel, and interconnected families."
        rating="8.7"
        poster="https://resizing.flixster.com/lpJkDxnEFNQT1OWJjnmYfvpAHJ0=/ems.cHJkLWVtcy1hc3NldHMvdHZzZXJpZXMvUlRUVjI2NjgyOS53ZWJw"
        trailer="https://www.youtube.com/watch?v=rrwycJ08PSA"
      />

      <MovieCard
        movieName="From"
        actors="Harold Perrineau, Catalina Sandino Moreno"
        releaseDate="20 February 2022"
        description="Residents of a mysterious town struggle to survive while uncovering its terrifying secrets."
        rating="7.8"
        poster="https://miro.medium.com/v2/resize:fit:1400/1*39M4XbHXCTfBenNNqLLyLA@2x.jpeg"
        trailer="https://www.youtube.com/watch?v=pDHqAj4eJcM"
      />

      <MovieCard
        movieName="The 8 Show"
        actors="Ryu Jun-yeol, Chun Woo-hee"
        releaseDate="17 May 2024"
        description="Eight contestants trapped in a strange building earn money as time passes, but at a deadly cost."
        rating="7.3"
        poster="https://upload.wikimedia.org/wikipedia/en/3/3b/The_8_Show_poster.png"
        trailer="https://www.youtube.com/watch?v=YkN3Kj0nJ4A"
      />

      <MovieCard
        movieName="All of Us Are Dead"
        actors="Park Ji-hu, Yoon Chan-young"
        releaseDate="28 January 2022"
        description="Students trapped in a high school fight to survive a zombie outbreak."
        rating="7.5"
        poster="https://upload.wikimedia.org/wikipedia/en/2/24/All_of_Us_Are_Dead.jpeg"
        trailer="https://www.youtube.com/watch?v=IN5TD4VRcSM"
      />

    </div>
  )
}

export default App;