// The live-session mock beside the "Can't see where you live?" section.
import Image from "next/image";

export const CallMock = () => (
  <div className="br br-call" aria-hidden="true">
    <div className="br-screen">
      <Image src="/media/meet-nick.jpg" alt="" fill sizes="520px" />
    </div>
  </div>
);
