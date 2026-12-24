import VideoLoop from "../motion/VideoLoop";

// Real footage of Nick, one clip per step. The clip for the current step is the one on show.
export default function StepFilm({ clips, active }) {
  return (
    <div className="sfilm" aria-hidden="true">
      {clips.map((name, i) => (
        <div key={name} data-on={i === active}><VideoLoop name={name} /></div>
      ))}
    </div>
  );
}
