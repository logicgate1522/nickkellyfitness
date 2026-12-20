"use client";
import Image from "next/image";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import VideoLoop from "../motion/VideoLoop";
import useAutoStep from "../private/useAutoStep";
import { site } from "@/lib/site";

const MS = 6500;
const face = <Image src="/media/nick-cutout.webp" alt="" width={40} height={42} />;

// The questions asked before choosing, answered as a conversation with Nick.
export default function Ask({ items }) {
  const { ref, step, play, still, go } = useAutoStep(items.length, MS, 0.3);
  const at = still ? 0 : step;
  return (
    <div className="pg-ask" ref={ref} style={{ "--ms": `${MS}ms` }}>
      <div className="pg-nick">
        <VideoLoop name="talk" label="Nick talking about his coaching" />
        <div className="pg-offer">
          <p>Not sure which programme? Let&apos;s talk.<span>A free 15-minute conversation about your goals. No obligation and no hard sell.</span></p>
          <div>
            <EnquireButton className="pg-btn">Book my free call <Icon name="arrow" size={18} /></EnquireButton>
            <a className="pg-ghost" href={site.phoneHref}>Call {site.phoneDisplay}</a>
          </div>
        </div>
      </div>

      <div className="pg-chat">
        <div className="pg-who">{face}<p>Nick Kelly<span>Your coach</span></p></div>
        <div className="pg-thread">
          {items.map((f, i) => (
            <div key={`${f.q}-${i === at ? play : "off"}`} data-on={i === at} aria-hidden={i !== at}>
              <p className="pg-you">{f.q}</p>
              <div className="pg-reply">
                {face}
                <span className="pg-typing" aria-hidden="true"><i /><i /><i /></span>
                <p>{f.a}</p>
              </div>
            </div>
          ))}
        </div>
        <ul aria-label="Questions">
          {items.map((f, i) => (
            <li key={f.q}>
              <button type="button" aria-pressed={i === at} onClick={() => go(i)}>
                {f.q}
                <i key={`${i === at}-${play}`} data-run={i === at && play} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
