import VideoLoop from "../motion/VideoLoop";
import Chapter from "./Chapter";

const stops = [
  { name: "Scotland", meta: "2003", video: "kettlebell", text: "Coaching begins. The start of more than two decades of hands-on coaching: learning how different people train, and what each of them needs." },
  { name: "Dubai", meta: "10 years", video: "bands", text: "A decade with private clients, in an environment where high standards, discretion and personal attention were expected." },
  { name: "Devon", meta: "Today", video: "jetty", text: "Bringing that international experience into clients' homes and gardens in Axminster and the South West, with every piece of equipment brought along." },
  { name: "Online", meta: "Next", video: "bandpull", text: "A personal plan from me, built around you, with a weekly check-in, wherever you happen to live." },
];

export default function Path() {
  return (
    <Chapter
      id="journey" num="02" kicker="How I got here" title={<>From Scotland to <em>your front door.</em></>}
      items={stops.map((s) => ({ ...s, media: <VideoLoop name={s.video} label={`${s.name}: ${s.meta}`} eager />, over: <p className="ab-big" aria-hidden="true">{s.meta}<span>{s.name}</span></p> }))}
    />
  );
}
