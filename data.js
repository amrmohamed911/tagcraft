const LESSONS = [

  // ── Level 1: Foundations ──
  {
    id: 1, level: 1, title: "Setup Environment",
    code: `<!DOCTYPE html>\n<html>\n<head><title>My Page</title></head>\n<body>\n  <h1>Hello World!</h1>\n</body>\n</html>`,
    body: `<h3>What do you need?</h3>
<p>Just two things: a <strong>text editor</strong> and a <strong>web browser</strong>. Nothing to install.</p>

<h3>Best free editor: VS Code</h3>
<p>Download it from <code>code.visualstudio.com</code>. Once you have it:</p>
<ul>
  <li>Create a new file and save it as <code>index.html</code></li>
  <li>Write some HTML inside</li>
  <li>Open the file in your browser to see your page</li>
</ul>

<p>Install the <strong>Live Server</strong> extension inside VS Code — it auto-refreshes your page every time you save.</p>`
  },
  {
    id: 2, level: 1, title: "Doctype & Head",
    code: `<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width">\n  <title>Page Title</title>\n</head>\n<body>\n  <p>Content here</p>\n</body>\n</html>`,
    body: `<h3>The first line: DOCTYPE</h3>
<p>Always start with <code>&lt;!DOCTYPE html&gt;</code>. It tells the browser this is an HTML5 page. Without it, things may display incorrectly.</p>

<h3>The &lt;head&gt; section</h3>
<p>The <code>&lt;head&gt;</code> holds settings about your page — not the visible content:</p>
<ul>
  <li><code>&lt;meta charset="UTF-8"&gt;</code> — supports all letters, emojis, and symbols</li>
  <li><code>&lt;meta name="viewport"&gt;</code> — makes the page look right on phones</li>
  <li><code>&lt;title&gt;</code> — the text that shows on the browser tab</li>
</ul>

<p>Add <code>lang="en"</code> to your <code>&lt;html&gt;</code> tag — it helps search engines and screen readers know what language your page is in.</p>`
  },
  {
    id: 3, level: 1, title: "Body Attributes",
    code: `<!DOCTYPE html>\n<html>\n<head><title>Body Attrs</title></head>\n<body style="background:#f0f0f0; color:#333; margin:20px;">\n  <p>Styled body!</p>\n</body>\n</html>`,
    body: `<h3>The &lt;body&gt; tag</h3>
<p>Everything the visitor <strong>sees</strong> goes inside <code>&lt;body&gt;</code>. Text, images, buttons, videos — all of it lives here.</p>

<h3>Useful attributes</h3>
<ul>
  <li><strong>style</strong> — adds CSS directly to the element</li>
  <li><strong>class</strong> — connects a CSS style rule to this element</li>
  <li><strong>id</strong> — gives this element a unique name so you can target it</li>
  <li><strong>onload</strong> — runs a JavaScript function when the page finishes loading</li>
</ul>

<p>Avoid putting too many styles directly on <code>&lt;body&gt;</code>. A separate <code>style.css</code> file is cleaner and easier to maintain as your project grows.</p>`
  },
  {
    id: 4, level: 1, title: "HTML Headings",
    code: `<h1>Main Title</h1>\n<h2>Section</h2>\n<h3>Sub-section</h3>\n<h4>Detail</h4>\n<h5>Small detail</h5>\n<h6>Smallest</h6>`,
    body: `<h3>6 heading levels</h3>
<p>HTML gives you 6 heading sizes — from <code>&lt;h1&gt;</code> (biggest) to <code>&lt;h6&gt;</code> (smallest). Think of them like the chapters and sub-chapters in a book.</p>

<h3>The golden rule</h3>
<p>Use <strong>only one <code>&lt;h1&gt;</code></strong> per page. It's your main title. Then use <code>&lt;h2&gt;</code> for sections, <code>&lt;h3&gt;</code> for sub-sections, and so on — like a document outline.</p>

<p>Google and screen readers use your heading order to understand your page. Good headings improve SEO and accessibility.</p>`
  },
  {
    id: 5, level: 1, title: "Text Formatting",
    code: `<p>Normal text</p>\n<p><strong>Bold text</strong></p>\n<p><em>Italic text</em></p>\n<p><u>Underlined</u></p>\n<p><mark>Highlighted</mark></p>\n<p><del>Strikethrough</del></p>\n<p>H<sub>2</sub>O and x<sup>2</sup></p>`,
    body: `<h3>Inline formatting tags</h3>
<p>These tags style text within a sentence — they don't start a new line:</p>
<ul>
  <li><code>&lt;strong&gt;</code> → <strong>bold</strong> (also signals importance to search engines)</li>
  <li><code>&lt;em&gt;</code> → <em>italic</em> (signals emphasis)</li>
  <li><code>&lt;u&gt;</code> → underline</li>
  <li><code>&lt;mark&gt;</code> → highlighted background</li>
  <li><code>&lt;del&gt;</code> → strikethrough</li>
  <li><code>&lt;sub&gt;</code> → subscript, e.g. H<sub>2</sub>O</li>
  <li><code>&lt;sup&gt;</code> → superscript, e.g. x<sup>2</sup></li>
</ul>

<p>Always prefer <code>&lt;strong&gt;</code> over <code>&lt;b&gt;</code>, and <code>&lt;em&gt;</code> over <code>&lt;i&gt;</code>. They look the same but carry meaning — which helps search engines and screen readers.</p>`
  },

  // ── Level 2: Links & Media ──
  {
    id: 6, level: 2, title: "Breaks & Aligning",
    code: `<p>Line one<br>Line two</p>\n<hr>\n<p style="text-align:center">Centered</p>\n<p style="text-align:right">Right</p>`,
    body: `<h3>Line break — &lt;br&gt;</h3>
<p><code>&lt;br&gt;</code> moves text to the next line inside the same paragraph. Use it for addresses or poems — not as a shortcut for spacing between paragraphs (use separate <code>&lt;p&gt;</code> tags for that).</p>

<h3>Horizontal divider — &lt;hr&gt;</h3>
<p><code>&lt;hr&gt;</code> draws a horizontal line across the page, useful for visually separating two sections of content.</p>

<p>Use CSS's <code>text-align</code> property: <code>left</code> (default), <code>center</code>, <code>right</code>, or <code>justify</code>.</p>`
  },
  {
    id: 7, level: 2, title: "HTML Lists",
    code: `<ul>\n  <li>Apples</li>\n  <li>Bananas</li>\n</ul>\n<ol>\n  <li>First step</li>\n  <li>Second step</li>\n</ol>\n<dl>\n  <dt>HTML</dt>\n  <dd>HyperText Markup Language</dd>\n</dl>`,
    body: `<h3>Unordered list — &lt;ul&gt;</h3>
<p>Creates a bullet-point list. Each item goes in an <code>&lt;li&gt;</code> tag. Use this when order doesn't matter.</p>

<h3>Ordered list — &lt;ol&gt;</h3>
<p>Creates a numbered list. Use when order matters, like step-by-step instructions. Add <code>type="A"</code> for letters or <code>type="I"</code> for Roman numerals.</p>

<h3>Description list — &lt;dl&gt;</h3>
<p>Pairs a term (<code>&lt;dt&gt;</code>) with its definition (<code>&lt;dd&gt;</code>). Perfect for glossaries or FAQs.</p>

<p>You can put a list inside another <code>&lt;li&gt;</code> to create nested sub-items.</p>`
  },
  {
    id: 8, level: 2, title: "Linking to File",
    code: `<!-- Link to another page -->\n<a href="about.html">About Us</a>\n\n<!-- Open in new tab -->\n<a href="https://example.com" target="_blank">Visit Site</a>\n\n<!-- Button-style link -->\n<a href="page.html" style="padding:8px 16px;background:#38598b;color:#fff;border-radius:6px;">Click Me</a>`,
    body: `<h3>The anchor tag — &lt;a&gt;</h3>
<p><code>&lt;a href="..."&gt;</code> creates a clickable link. Whatever is between the tags becomes the clickable text or image. The <code>href</code> attribute is the destination.</p>

<h3>Relative vs Absolute links</h3>
<ul>
  <li><strong>Relative:</strong> <code>about.html</code> — links to a file inside your own project folder</li>
  <li><strong>Absolute:</strong> <code>https://example.com</code> — links to an external website with the full URL</li>
</ul>

<p>Add <code>target="_blank"</code> to open the link in a new tab. Pair it with <code>rel="noopener"</code> for security — it prevents the new tab from accessing your page.</p>`
  },
  {
    id: 9, level: 2, title: "Linking to Sections",
    code: `<!-- Jump links -->\n<a href="#intro">Go to Intro</a>\n<a href="#contact">Go to Contact</a>\n\n<h2 id="intro">Introduction</h2>\n<p>Content here...</p>\n\n<h2 id="contact">Contact</h2>\n<p>Email us!</p>`,
    body: `<h3>Jump to a section</h3>
<p>Give any element an <code>id</code> attribute. Then link to it with <code>href="#id-name"</code> (the <code>#</code> is required). Clicking the link scrolls the page directly to that element.</p>

<h3>Table of contents</h3>
<p>This is perfect for long pages — create a list of links at the top that jump to each section below. Wikipedia uses this on almost every article.</p>

<p>Add this one CSS line to animate the scroll instead of jumping instantly:</p>
<pre style="background:#1e2440;color:#e2e8f8;padding:10px;border-radius:6px;font-size:0.85rem">html { scroll-behavior: smooth; }</pre>`
  },
  {
    id: 10, level: 2, title: "Linking to Email",
    code: `<!-- Email link -->\n<a href="mailto:hello@example.com">Email Us</a>\n\n<!-- With subject & body -->\n<a href="mailto:hi@site.com?subject=Hello&body=Hi there!">Send Email</a>\n\n<!-- Phone link -->\n<a href="tel:+1234567890">Call Us</a>`,
    body: `<h3>Email links — mailto:</h3>
<p>Use <code>href="mailto:email@example.com"</code> to open the visitor's email app with a new message already addressed to you.</p>

<h3>Pre-fill the email</h3>
<p>You can pre-fill parts of the email by adding parameters:</p>
<ul>
  <li><code>?subject=Hello</code> — sets the subject line</li>
  <li><code>&amp;body=Hi there!</code> — fills in the message body</li>
</ul>

<p>Use <code>href="tel:+1234567890"</code> to make a phone number clickable. On mobile devices, tapping it opens the dialer directly.</p>`
  },

  // ── Level 3: Images & Tables ──
  {
    id: 11, level: 3, title: "Images",
    code: `<!-- Basic image -->\n<img src="photo.jpg" alt="A photo" width="300">\n\n<!-- Centered image -->\n<div style="text-align:center">\n  <img src="logo.png" alt="Logo" style="border-radius:8px;">\n</div>\n\n<!-- Responsive image -->\n<img src="banner.jpg" alt="Banner" style="max-width:100%;height:auto">`,
    body: `<h3>The &lt;img&gt; tag</h3>
<p><code>&lt;img&gt;</code> is self-closing — it doesn't need a closing tag. Two required attributes:</p>
<ul>
  <li><strong>src</strong> — the path or URL of the image file</li>
  <li><strong>alt</strong> — a short text description of the image</li>
</ul>

<h3>Sizing images</h3>
<p>Use <code>width</code> and <code>height</code> attributes, or control it with CSS. To make images fit any screen: <code>max-width:100%; height:auto</code></p>

<p>Write meaningful alt text for every image. It shows if the image fails to load, and screen readers read it aloud for visually impaired users. For purely decorative images, use <code>alt=""</code>.</p>`
  },
  {
    id: 12, level: 3, title: "Image Map",
    code: `<img src="planets.jpg" alt="Planets" usemap="#planetmap" width="400">\n<map name="planetmap">\n  <area shape="circle" coords="90,58,30" href="sun.html" alt="Sun">\n  <area shape="rect" coords="200,20,280,80" href="earth.html" alt="Earth">\n</map>`,
    body: `<h3>What is an Image Map?</h3>
<p>An image map lets you define <strong>multiple clickable zones</strong> on a single image — each linking to a different page. Think of a world map where clicking each country takes you somewhere different.</p>

<h3>How to set it up</h3>
<ul>
  <li>Add <code>usemap="#name"</code> to your <code>&lt;img&gt;</code> tag</li>
  <li>Create a <code>&lt;map name="name"&gt;</code> element below it</li>
  <li>Add <code>&lt;area&gt;</code> tags inside — each defines a clickable zone with a shape, coordinates, and an href</li>
</ul>

<h3>Area shapes</h3>
<ul>
  <li><strong>rect</strong> — rectangle: x1,y1,x2,y2</li>
  <li><strong>circle</strong> — circle: x,y,radius</li>
  <li><strong>poly</strong> — custom polygon: x1,y1,x2,y2,...</li>
</ul>`
  },
  {
    id: 13, level: 3, title: "IFrame",
    code: `<!-- Embed a website -->\n<iframe src="https://example.com" width="600" height="400" title="Example"></iframe>\n\n<!-- Embed YouTube video -->\n<iframe width="560" height="315"\n  src="https://youtu.be/hMJXrpn8c8Y?si=OelKLUqADqlvZjAb"\n  title="Video"\n  allowfullscreen>\n</iframe>`,
    body: `<h3>What is an IFrame?</h3>
<p><code>&lt;iframe&gt;</code> embeds another webpage inside your page — like a window showing a different site or video. The content inside runs completely independently from your page.</p>

<h3>Common uses</h3>
<ul>
  <li>YouTube or Vimeo videos</li>
  <li>Google Maps</li>
  <li>External widgets (live chat, booking forms)</li>
  <li>PDF file viewers</li>
</ul>

<h3>Important attributes</h3>
<ul>
  <li><strong>title</strong> — always add one (required for accessibility)</li>
  <li><strong>allowfullscreen</strong> — lets users go fullscreen (needed for videos)</li>
  <li><strong>sandbox</strong> — restricts what the embedded page can do (safer for untrusted content)</li>
</ul>`
  },
  {
    id: 14, level: 3, title: "Table Structure",
    code: `<table border="1">\n  <thead>\n    <tr>\n      <th>Name</th>\n      <th>Age</th>\n      <th>City</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td>Alice</td>\n      <td>25</td>\n      <td>Cairo</td>\n    </tr>\n    <tr>\n      <td>Bob</td>\n      <td>30</td>\n      <td>London</td>\n    </tr>\n  </tbody>\n</table>`,
    body: `<h3>Table building blocks</h3>
<p>A table is built from several tags working together:</p>
<ul>
  <li><code>&lt;table&gt;</code> — the outer wrapper</li>
  <li><code>&lt;thead&gt;</code> — groups the header row(s)</li>
  <li><code>&lt;tbody&gt;</code> — groups the main data rows</li>
  <li><code>&lt;tr&gt;</code> — one row in the table</li>
  <li><code>&lt;th&gt;</code> — a header cell (bold and centered by default)</li>
  <li><code>&lt;td&gt;</code> — a regular data cell</li>
</ul>

<p>A table is just a grid. Each <code>&lt;tr&gt;</code> is a row. Inside each row, <code>&lt;td&gt;</code> elements are the columns.</p>`
  },
  {
    id: 15, level: 3, title: "Table Merging Cells",
    code: `<table border="1" style="border-collapse:collapse;width:300px">\n  <tr>\n    <th colspan="2">Full Name</th>\n    <th>Score</th>\n  </tr>\n  <tr>\n    <td>Alice</td>\n    <td>Smith</td>\n    <td rowspan="2">95</td>\n  </tr>\n  <tr>\n    <td>Bob</td>\n    <td>Jones</td>\n  </tr>\n</table>`,
    body: `<h3>Merge columns — colspan</h3>
<p><code>colspan="2"</code> makes one cell stretch across 2 columns. When you use it, that row needs one fewer <code>&lt;td&gt;</code> to keep the total correct.</p>

<h3>Merge rows — rowspan</h3>
<p><code>rowspan="2"</code> makes one cell stretch down across 2 rows. The rows below it should also have one fewer <code>&lt;td&gt;</code> to balance things out.</p>

<p>Cell merging is common in schedules, pricing tables, and reports — any time a header spans several columns, or a value applies to multiple rows.</p>`
  },
  {
    id: 16, level: 3, title: "Table Formatting",
    code: `<style>\n  table { border-collapse: collapse; width: 100%; }\n  th { background: #38598b; color: white; padding: 10px; }\n  td { padding: 8px; border-bottom: 1px solid #ddd; }\n  tr:hover { background: #f0f2fb; }\n  tr:nth-child(even) { background: #e7eaf6; }\n</style>\n<table>\n  <tr><th>Item</th><th>Price</th></tr>\n  <tr><td>Apple</td><td>$1</td></tr>\n  <tr><td>Banana</td><td>$0.5</td></tr>\n</table>`,
    body: `<h3>Clean borders</h3>
<p><code>border-collapse: collapse</code> removes the double-border that tables have by default, giving you clean single-line borders.</p>

<h3>Zebra striping</h3>
<p><code>tr:nth-child(even)</code> targets every other row and gives it a different background. This makes long tables much easier to read.</p>

<h3>Hover highlight</h3>
<p><code>tr:hover</code> adds a highlight color when the mouse is over a row — a small detail that makes tables feel more interactive.</p>

<p>Wrap your table in <code>&lt;div style="overflow-x:auto"&gt;</code> so it scrolls sideways on small screens instead of overflowing the layout.</p>`
  },

  // ── Level 4: Forms ──
  {
    id: 17, level: 4, title: "Forms Overview",
    code: `<form action="/submit" method="post">\n  <label for="name">Name:</label>\n  <input type="text" id="name" name="name" placeholder="Your name"><br><br>\n\n  <label for="email">Email:</label>\n  <input type="email" id="email" name="email"><br><br>\n\n  <button type="submit">Submit</button>\n</form>`,
    body: `<h3>What is a form?</h3>
<p>A form collects information from visitors — like a login page, contact form, or checkout page. When submitted, the data is sent to a server or handled by JavaScript.</p>

<h3>Two key attributes</h3>
<ul>
  <li><strong>action</strong> — the URL where the form data will be sent</li>
  <li><strong>method</strong> — <code>get</code> puts data in the URL (visible), <code>post</code> sends it in the request body (more secure)</li>
</ul>

<p>Always connect a <code>&lt;label&gt;</code> to its input using <code>for="inputId"</code>. This lets users click the label text to focus the input, and it's required for screen readers.</p>`
  },
  {
    id: 18, level: 4, title: "Form Input Types",
    code: `<form>\n  <input type="text" placeholder="Text"><br>\n  <input type="password" placeholder="Password"><br>\n  <input type="number" min="0" max="100"><br>\n  <input type="date"><br>\n  <input type="color" value="#38598b"><br>\n  <input type="range" min="0" max="10"><br>\n  <input type="checkbox"> Check me<br>\n  <input type="radio" name="r"> Option A\n  <input type="radio" name="r"> Option B\n</form>`,
    body: `<h3>The type attribute</h3>
<p>The <code>type</code> attribute on <code>&lt;input&gt;</code> controls how the field looks and what it accepts:</p>
<ul>
  <li><strong>text</strong> — standard single-line text box</li>
  <li><strong>password</strong> — hides characters as the user types</li>
  <li><strong>email</strong> — validates email format automatically</li>
  <li><strong>number</strong> — only accepts numbers, supports min/max</li>
  <li><strong>date</strong> — shows a date picker</li>
  <li><strong>color</strong> — shows a color picker</li>
  <li><strong>range</strong> — a draggable slider</li>
  <li><strong>checkbox</strong> — a tick box (yes/no)</li>
  <li><strong>radio</strong> — one choice from a group (give them the same <code>name</code>)</li>
  <li><strong>file</strong> — lets users upload a file from their device</li>
</ul>`
  },
  {
    id: 19, level: 4, title: "Form Tag Attributes",
    code: `<form>\n  <!-- Required field -->\n  <input type="text" required placeholder="Required"><br><br>\n\n  <!-- Min/Max length -->\n  <input type="text" minlength="3" maxlength="20" placeholder="3-20 chars"><br><br>\n\n  <!-- Pattern validation -->\n  <input type="text" pattern="[A-Za-z]+" placeholder="Letters only"><br><br>\n\n  <!-- Disabled & Readonly -->\n  <input type="text" value="Read only" readonly><br>\n  <input type="text" value="Disabled" disabled><br><br>\n\n  <button type="submit">Test Validation</button>\n</form>`,
    body: `<h3>Validation attributes</h3>
<p>These add automatic checks before the form submits — no JavaScript needed:</p>
<ul>
  <li><strong>required</strong> — the field cannot be left empty</li>
  <li><strong>minlength / maxlength</strong> — set minimum and maximum character counts</li>
  <li><strong>min / max</strong> — set number or date limits</li>
  <li><strong>pattern</strong> — a regex the input must match (e.g. letters only)</li>
</ul>

<h3>State attributes</h3>
<ul>
  <li><strong>disabled</strong> — field is greyed out and inactive; its value is NOT sent with the form</li>
  <li><strong>readonly</strong> — user can see the value but not change it; it IS sent with the form</li>
  <li><strong>autofocus</strong> — puts the cursor in this field automatically when the page loads</li>
</ul>`
  },
  {
    id: 20, level: 4, title: "Textarea and Select",
    code: `<form>\n  <label>Message:</label><br>\n  <textarea rows="4" cols="40" placeholder="Type here..."></textarea><br><br>\n\n  <label>Country:</label>\n  <select name="country">\n    <optgroup label="Africa">\n      <option value="eg">Egypt</option>\n      <option value="ng">Nigeria</option>\n    </optgroup>\n    <optgroup label="Europe">\n      <option value="uk">UK</option>\n      <option value="fr">France</option>\n    </optgroup>\n  </select><br><br>\n\n  <button type="submit">Submit</button>\n</form>`,
    body: `<h3>Textarea — multi-line input</h3>
<p><code>&lt;textarea&gt;</code> creates a resizable text box for longer messages like comments or bios. Use <code>rows</code> and <code>cols</code> to set the default size, or control it with CSS.</p>

<h3>Select — dropdown menu</h3>
<p><code>&lt;select&gt;</code> creates a dropdown list. Each <code>&lt;option&gt;</code> is one choice. Add <code>multiple</code> to let users pick more than one option at once.</p>

<p>Use <code>&lt;optgroup label="..."&gt;</code> to group related options under a heading — great for long dropdowns like country lists. Add <code>selected</code> to any option to make it the default choice.</p>`
  }

];
// ════════════════════════════════
//  Quiz Data
// ════════════════════════════════
const QUIZ_DATA = {

  1: [
    { q: "Which tag wraps the entire HTML page?", o: ["<body>", "<main>", "<html>", "<head>"], a: 2 },
    { q: "Why do we use <!DOCTYPE html>?", o: ["To style page", "To tell browser it's HTML5", "To run JS", "To add title"], a: 1 },
    { q: "Where do we put the page title?", o: ["<head>", "<title>", "<meta>", "<h1>"], a: 1 },
    { q: "How many heading levels exist?", o: ["4", "5", "6", "7"], a: 2 },
    { q: "Which tag adds importance (not just bold)?", o: ["<b>", "<strong>", "<bold>", "<em>"], a: 1 },
    { q: "What does meta viewport do?", o: ["Adds emoji", "Makes page responsive", "Changes color", "Adds font"], a: 1 },
    { q: "Which tag gives emphasis (italic meaning)?", o: ["<i>", "<em>", "<italic>", "<strong>"], a: 1 },
    { q: "What does <mark> do?", o: ["Bold text", "Highlight text", "Delete text", "Italic text"], a: 1 },
    { q: "Which is correct for superscript?", o: ["<sub>", "<sup>", "<top>", "<power>"], a: 1 },
    { q: "Why should <h1> be used once?", o: ["For style", "For SEO and structure", "For color", "No reason"], a: 1 }
  ],

  2: [
    { q: "Which tag breaks line without new paragraph?", o: ["<p>", "<br>", "<hr>", "<line>"], a: 1 },
    { q: "What does <hr> represent?", o: ["New line", "Section break", "Image", "Heading"], a: 1 },
    { q: "Which list shows order?", o: ["<ul>", "<ol>", "<dl>", "<li>"], a: 1 },
    { q: "How to open link in new tab?", o: ["target='new'", "target='_blank'", "newtab", "open='tab'"], a: 1 },
    { q: "How to jump to section id='about'?", o: ["href='about'", "href='#about'", "href='.about'", "href='@about'"], a: 1 },
    { q: "Which is correct email link?", o: ["email:", "mail:", "mailto:", "send:"], a: 2 },
    { q: "Which tag defines list item?", o: ["<li>", "<ul>", "<dl>", "<dt>"], a: 0 },
    { q: "Which CSS centers text?", o: ["align:center", "text:center", "text-align:center", "center:true"], a: 2 },
    { q: "What does tel: do?", o: ["Open SMS", "Call number", "Send email", "Open link"], a: 1 },
    { q: "Which list is best for definitions?", o: ["<ul>", "<ol>", "<dl>", "<li>"], a: 2 }
  ],

  3: [
    { q: "Why is alt important?", o: ["Design", "SEO + accessibility", "Speed", "Size"], a: 1 },
    { q: "Which tag defines clickable area in image map?", o: ["<map>", "<area>", "<zone>", "<imgmap>"], a: 1 },
    { q: "What connects image to map?", o: ["map", "usemap", "linkmap", "srcmap"], a: 1 },
    { q: "Which tag embeds another page?", o: ["<frame>", "<iframe>", "<embed>", "<include>"], a: 1 },
    { q: "Where do table headers go?", o: ["<tbody>", "<thead>", "<th>", "<tr>"], a: 1 },
    { q: "What does colspan do?", o: ["Merge rows", "Merge columns", "Add border", "Add spacing"], a: 1 },
    { q: "Which CSS removes double borders?", o: ["border:none", "border-collapse:collapse", "border:single", "clean-border"], a: 1 },
    { q: "Which selects every even row?", o: ["tr:even", "tr:nth-child(even)", "tr:2n", "tr:alternate"], a: 1 },
    { q: "What does rowspan='2' mean?", o: ["2 columns", "2 rows", "2 tables", "2 borders"], a: 1 },
    { q: "Which wraps image map?", o: ["<map>", "<imgmap>", "<areas>", "<zone>"], a: 0 }
  ],

  4: [
    { q: "Which method hides data from URL?", o: ["get", "post", "send", "push"], a: 1 },
    { q: "Which input hides typed text?", o: ["text", "password", "hidden", "secure"], a: 1 },
    { q: "Which makes field required?", o: ["must", "required", "needed", "validate"], a: 1 },
    { q: "Which creates multi-line input?", o: ["input text", "textarea", "textbox", "multiline"], a: 1 },
    { q: "Which groups dropdown options?", o: ["group", "optgroup", "options", "selectgroup"], a: 1 },
    { q: "Difference between disabled and readonly?", o: ["Same", "Disabled not sent, readonly sent", "Readonly hidden", "Disabled editable"], a: 1 },
    { q: "What does pattern use?", o: ["CSS", "URL", "Regex", "JS"], a: 2 },
    { q: "Which shows color picker?", o: ["picker", "color", "rgb", "palette"], a: 1 },
    { q: "How to set default option?", o: ["default", "checked", "selected", "active"], a: 2 },
    { q: "Why use label with for?", o: ["Style", "Accessibility + usability", "Speed", "Color"], a: 1 }
  ]

};