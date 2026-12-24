import Image from "next/image";

// A live online session, drawn small: the camera frame with someone mid-squat (the joints a coach watches are lit), Nick in the
// corner as on a video call, the rep count ticking up, a heartbeat running and the form callout appearing at the bottom of each rep.
export default function LiveSession() {
  return (
    <div className="lv" role="img" aria-label="An animated live online training session: Nick coaching someone through squats on a video call">
      <div className="lv-bar" aria-hidden="true">
        <span className="lv-live"><i />LIVE</span>
        <span className="lv-title">1-to-1 coaching</span>
        <span className="lv-signal"><i /><i /><i /><i /></span>
      </div>
      <div className="lv-body" aria-hidden="true">
        <div className="lv-stage">
          <b className="lv-corner" style={{ "--c": 0 }} /><b className="lv-corner" style={{ "--c": 1 }} /><b className="lv-corner" style={{ "--c": 2 }} /><b className="lv-corner" style={{ "--c": 3 }} />
          <span className="lv-scan" />
          <svg viewBox="0 0 120 120" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path className="lv-floor" d="M8 106H112" />
            <g transform="translate(52 104)">
              <g className="lv-shin">
                <path d="M0 0V-27" />
                <g transform="translate(0 -27)">
                  <g className="lv-thigh">
                    <path d="M0 0V-29" />
                    <g transform="translate(0 -29)">
                      <g className="lv-torso">
                        <path d="M0 0V-32" />
                        <circle className="lv-head" cx="0" cy="-40" r="7" />
                        <path className="lv-arm" d="M0 -27 12 -22" />
                        <circle className="lv-kb" cx="15" cy="-21" r="5" />
                        <circle className="lv-joint" cx="0" cy="-27" r="2.6" />
                      </g>
                      <circle className="lv-joint lv-hot" cx="0" cy="0" r="3" />
                    </g>
                  </g>
                  <circle className="lv-joint lv-hot" cx="0" cy="0" r="3" />
                </g>
              </g>
              <circle className="lv-joint" cx="0" cy="0" r="2.6" />
            </g>
          </svg>
          <span className="lv-form"><svg viewBox="0 0 12 12" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m2 6.5 2.6 2.6L10 3.4" /></svg>Chest up</span>
          <span className="lv-pip"><Image src="/media/nick-cutout.webp" alt="" width={44} height={44} /><i /></span>
        </div>
        <div className="lv-side">
          <p className="lv-rep"><small>Rep</small><b /><span>/ 8</span></p>
          <svg className="lv-ecg" viewBox="0 0 120 30" preserveAspectRatio="none" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <g className="lv-ecg-run">
              <path d="M0 16H14L18 16 22 5 27 26 31 16H52L56 16 60 5 65 26 69 16H90L94 16 98 5 103 26 107 16H120L134 16 138 16 142 5 147 26 151 16H172L176 16 180 5 185 26 189 16H210L214 16 218 5 223 26 227 16H240" />
            </g>
          </svg>
          <p className="lv-bpm"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14S1.5 9.8 1.5 5.6A3.3 3.3 0 0 1 8 4.2a3.3 3.3 0 0 1 6.5 1.4C14.5 9.8 8 14 8 14Z" /></svg><b /> bpm</p>
        </div>
      </div>
    </div>
  );
}
