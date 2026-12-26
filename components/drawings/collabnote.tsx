import type { CSSProperties } from "react";

/** Four people in one document. The movement is all CSS, in project-page.css. */
export function SharedDocument() {
  return (
    <div className="doc">
      <div className="db">
        <b />
        COLLABNOTE
        <span>
          <u />4 ONLINE
        </span>
      </div>
      <div className="dl h" style={{ top: "10.5cqw" }}>
        Launch plan
        <span className="ty akt">
          <span className="tx">&nbsp;for Friday</span>
          <s style={{ background: "#f97316" }} />
          <Cursor className="ak" color="#f97316" label="akki — writing" />
        </span>
      </div>
      <div className="dl" style={{ top: "18.5cqw" }}>
        Everyone edits one page,{" "}
        <span className="ty elt">
          <mark />
          <span style={{ position: "relative" }}>all at the same time</span>
          <Cursor className="el" color="#f5a30b" label="elena — revising" />
        </span>
        .
      </div>
      <div className="dl" style={{ top: "24.3cqw" }}>
        <span className="ty sat">
          <span className="tx">No locks and no lost work. Edits just merge.</span>
          <s style={{ background: "#f062a8" }} />
          <Cursor className="sa" color="#f062a8" label="sarah — typing" />
        </span>
      </div>
      <Task className="t1" top="32.5cqw" text="Invite the team" />
      <Task className="t2" top="38.3cqw" text="Share the draft" />
      <div className="dl" style={{ top: "32.5cqw" }}>
        <Cursor className="de" color="#19c08a" label="devin — in sync" />
      </div>
    </div>
  );
}

function Cursor({ className, color, label }: { className: string; color: string; label: string }) {
  return (
    <span className={`cu ${className}`} style={{ "--c": color } as CSSProperties}>
      <svg viewBox="0 0 14 14">
        <path d="M1 1l11.5 4.6-5 1.9-1.9 5z" fill={color} stroke="#f3f3f1" strokeWidth=".8" />
      </svg>
      <em>{label}</em>
    </span>
  );
}

function Task({ className, top, text }: { className: string; top: string; text: string }) {
  return (
    <div className="dl" style={{ top }}>
      <span className={`tk ${className}`}>
        <i>
          <svg viewBox="0 0 10 10">
            <path d="M2 5.3l2.2 2.2L8.2 3" fill="none" stroke="#111" strokeWidth="1.6" />
          </svg>
        </i>
        {text}
      </span>
    </div>
  );
}

export function Permissions() {
  return (
    <div className="cn">
      <p>
        <b>Owner</b>everything
      </p>
      <p>
        <b>Write</b>can edit
      </p>
      <p>
        <b>Read</b>can view
      </p>
    </div>
  );
}

export function Autosave() {
  return (
    <div className="cn sv">
      <span>Save</span>→<span>Saving...</span>→<span className="on">Saved</span>
    </div>
  );
}
