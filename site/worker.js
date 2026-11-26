// Runs Python (Pyodide) in the background so the page never freezes.
const PYODIDE = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
importScripts(PYODIDE + "pyodide.js");

let py, ready;
const send = (type, data) => postMessage({ type, ...data });

async function setup() {
  send("status", { text: "Loading Python…" });
  py = await loadPyodide({ indexURL: PYODIDE });
  send("status", { text: "Loading libraries…" });
  await py.loadPackage(["micropip", "lxml", "pillow", "typing-extensions"]);
  const micropip = py.pyimport("micropip");
  const wheel = new URL("assets/python_docx-1.2.0-py3-none-any.whl", self.location.href).href;
  await micropip.install(wheel, { deps: false });
  const zip = await (await fetch(new URL("assets/formatter.zip", self.location.href))).arrayBuffer();
  py.unpackArchive(zip, "zip", { extractDir: "/home/pyodide/app" });
  py.runPython("import sys; sys.path.insert(0, '/home/pyodide/app')\nimport web_api");
  send("ready", {});
}
ready = setup().catch(e => send("fatal", { text: String(e) }));

onmessage = async ({ data }) => {
  await ready;
  if (!py) return;
  try {
    const run = py.pyimport("web_api").run;
    const result = run(
      data.file, data.name, data.poster, data.toc, data.pageNumbers,
      data.cover, data.photo || null, JSON.stringify(data.overrides || {})
    );
    const out = py.FS.readFile("/tmp/out.docx");
    send("done", { id: data.id, meta: JSON.parse(result), out }, );
  } catch (e) {
    send("error", { id: data.id, text: String(e.message || e).split("\n").slice(-4).join("\n") });
  }
};
