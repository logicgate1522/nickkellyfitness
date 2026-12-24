import Lifter from "@/components/private/Lifter";

// Hero animation for /blog: effort. A lifter squats and presses, a heartbeat line runs underneath.
export default function HeroEffort() {
  return (
    <div className="kw" aria-hidden="true">
      <p className="kw-top"><b>Hard work</b><span><i />Strong</span></p>
      <div className="kw-stage"><Lifter /></div>
      <svg className="kw-ecg" viewBox="0 0 200 40" preserveAspectRatio="none">
        <path d="M0 20H52l6-12 8 26 8-30 8 24 6-8H200" />
      </svg>
    </div>
  );
}
