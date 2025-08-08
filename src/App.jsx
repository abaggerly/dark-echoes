import { useState } from "react";
import { episodeList } from "./data";

export default function App() {
  const [episodes] = useState(episodeList);
  const [selectedEpisode, setSelectedEpisode] = useState();

  /** Detailed information about the selected puppy */
  function EpisodeDetails() {
    if (!selectedEpisode) {
      return (
        <section className="details bg-dark text-white mx-auto p-2">
          <h2 className="text-center">Episode Details</h2>
          <hr></hr>
          <p className="text-center">Select an Episode to learn more.</p>
          <hr></hr>
        </section>
      );
    }

    return (
      <section className="details bg-dark text-white mx-auto p-2">
        <h2 className="text-center">Episode {selectedEpisode.id}</h2>
        <h4 className="text-center">{selectedEpisode.title} </h4>
        <hr></hr>
        <p className="text-center">
          {selectedEpisode.description}.
        </p>
        <hr></hr>
        <button className="btn btn-outline-light w-100" >Watch Now</button>
      </section>
    );
  }

  /** List of puppies that a user can select from */
  function Episode() {
    return (
      <section className="episode bg-dark text-white mx-auto p-2" >
        <h2 className="text-center">Episodes</h2>
        <ul className="list-group episode">
          {episodes.map((episode) => (
            <li key={episode.id} className="list-group-item" onClick={() => setSelectedEpisode(episode)}>
              {episode.title}
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <>
      <header>
        <h1 className="text-center">Dark Echoes</h1>
      </header>
      <main>
        <Episode />
        <br></br>
        <EpisodeDetails />
      </main>
    </>
  );
}
