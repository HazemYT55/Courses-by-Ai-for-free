// Integration boundary for lesson videos.
// Six lessons have short automated text-slideshow videos (scripted from the catalog text; no AI, no narration, no captions).
// No video hosting or AI generation service is connected, so every other lesson has no video. To add real videos later, add entries to MANIFEST:
//   "<lessonId>": {url, kind: "automated"|"prerecorded"|"ai-generated"|"ai-assisted"|"sample", captions: "<optional vtt url>", transcript: "<text>"}
// `kind` is shown to the viewer, so it must be accurate.
// AI generation would need a server-side service holding the API key; keys must never be put in this client code.
const MANIFEST = (typeof window!=="undefined" && window.__CBAFF_TEST_MANIFEST) || {
 "python:what": {
  "url": "python-what.mp4",
  "kind": "automated",
  "transcript": "Python. A general-purpose language that emphasizes readable code and uses indentation to group statements. Where Python is used: Web development, scientific and numeric computing, education, scripting. First look. Code: print(\"Hello, world!\") Prints text to the screen. Python uses indentation to group code. Related languages: Ruby, Julia, R."
 },
 "javascript:what": {
  "url": "javascript-what.mp4",
  "kind": "automated",
  "transcript": "JavaScript. The scripting language of web browsers, also used on servers. Where JavaScript is used: Web front ends, servers, tooling. First look. Code: console.log(\"Hello, world!\"); Writes a message to the browser or Node.js console. Related languages: TypeScript, CoffeeScript, Dart."
 },
 "sql:what": {
  "url": "sql-what.mp4",
  "kind": "automated",
  "transcript": "SQL. A declarative language for querying and managing relational databases. Where SQL is used: Databases, reporting, data analysis. First look. Code: SELECT 'Hello, world!' AS greeting; Asks the database for a value. SQL describes what you want, not how to loop. Related languages: PL/SQL, T-SQL, Datalog."
 },
 "prolog:what": {
  "url": "prolog-what.mp4",
  "kind": "automated",
  "transcript": "Prolog. A logic programming language based on facts and rules. Where Prolog is used: Artificial intelligence research, rule-based systems, education. First look. Code: parent(tom, bob). ?- parent(tom, bob). true. A fact, then a query about it. Prolog answers by searching its facts and rules. Related languages: Datalog, Mercury, Erlang."
 },
 "c:what": {
  "url": "c-what.mp4",
  "kind": "automated",
  "transcript": "C. A general-purpose language that gives fairly direct access to memory and hardware features; programmers manage memory themselves. Where C is used: Operating systems, embedded devices, libraries. First look. Code: #include <stdio.h>  int main(void) {     printf(\"Hello, world!\n\");     return 0; } A complete C program. It starts running in main. Related languages: C++, Rust, Zig."
 },
 "scratch:what": {
  "url": "scratch-what.mp4",
  "kind": "automated",
  "transcript": "Scratch. A block-based visual language where you snap blocks together, aimed at children and beginners. Where Scratch is used: Learning programming concepts, animations, games. Scratch programs are built by snapping blocks together, not by typing code. Related languages: Python."
 }
}; // the test hook is only used by tests (see test/)
const VideoSource = {
  generationAvailable: false,
  get(lessonId){ return MANIFEST[lessonId] || null; }
};
if (typeof module!=="undefined") module.exports={VideoSource};
