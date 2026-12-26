export function MemoryWarning() {
  return (
    <div className="term">
      <span className="cmd">$ ./procwatch --pid 1234 --interval 1 --samples 4</span>
      {`
ProcWatch - Linux Process Health Monitor
PID: 1234 Name: my-server

Time      RSS (MB)  Threads  Open FDs State
22:10:01      48.2       12        19 S
22:10:02      48.6       12        19 S
22:10:03      51.4       13        20 S
22:10:04      67.8       18        24 S

`}
      <span className="warn">{"WARNING: Memory usage increased by 40.7%\nduring observation."}</span>
      {"\nSamples collected: 4"}
    </div>
  );
}

export function JsonOutput() {
  return (
    <div className="term">
      <span className="cmd">$ ./procwatch --pid 1234 --json</span>
      {`
{"pid":1234,"rss_kb":49459,
 "threads":12,"open_fds":19,
 "state":"S"}
{"pid":1234,"rss_kb":49869,
 "threads":12,"open_fds":19,
 "state":"S"}`}
    </div>
  );
}

export function ProcessEnded() {
  return (
    <div className="term">
      {`PID: 1234 Name: worker
Time      RSS (MB)  Threads
22:10:01      12.4        2
22:10:02      12.4        2
`}
      <span className="warn">{"WARNING: Process 1234\nterminated unexpectedly\nduring observation."}</span>
    </div>
  );
}

export function CustomLimits() {
  return (
    <div className="term">
      {"# warn above 200 MB, or after 15% growth\n"}
      <span className="cmd">{"$ ./procwatch --pid 1234 \\\n    --rss-threshold 200 --growth-threshold 15"}</span>
    </div>
  );
}
