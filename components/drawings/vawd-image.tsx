import Image from "next/image";

const painting = (name: string) => `/images/paintings/${name}.webp`;

export function Upload() {
  return (
    <div className="up">
      <Image src={painting("tree")} alt="" width={112} height={78} style={{ left: 0, top: 6, transform: "rotate(-7deg)" }} />
      <Image src={painting("sea-creatures")} alt="" width={112} height={78} style={{ right: 0, top: 0, transform: "rotate(6deg)" }} />
      <Image src={painting("snowmen")} alt="" width={112} height={78} style={{ left: 44, top: 48, transform: "rotate(-1deg)" }} />
    </div>
  );
}

export function Vector() {
  return (
    <div className="vec">
      [ <b>0.021</b>, -0.148, <b>0.093</b>, 0.310,
      <br />
      -0.057, <b>0.224</b>, 0.008, <b>-0.191</b>,
      <br />
      0.076, -0.033, <b>0.265</b>, 0.119,
      <br />
      <b>-0.082</b>, 0.047, … 512 ]
    </div>
  );
}

export function Search() {
  return (
    <div className="find">
      <div className="q">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <path d="M11 4a7 7 0 1 0 0 14a7 7 0 1 0 0-14M16.5 16.5L21 21" />
        </svg>
        two snowmen having a snowball fight
      </div>
      <div className="r">
        {["snowmen", "tree", "chick", "sea-creatures"].map((name) => (
          <Image key={name} src={painting(name)} alt="" width={102} height={102} />
        ))}
      </div>
    </div>
  );
}
