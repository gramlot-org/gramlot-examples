# Gallery teaching and visual review — 2026-10-25

<!-- Document ID: GE-015 -->
<a id="ge-015-005"></a>
## 005 · Scope and acceptance criteria

Owner: “si devono essere tutti 'bellissimi' e facilissimi da capire.”
The reviewed inventory is the 93 common catalogue lessons. Host-only IDE/directory
pages and the separate menu prototype collection are not counted as these lessons.
This is local review work, not publication, release acceptance, or a claim of
pixel-perfect rendering on every browser/device.

A lesson should state what to try and what to observe; put the important result
next to its controls when possible; keep secondary configuration out of the first
view; use readable theme colors and compact spacing; and express its intent in
small Python/JavaScript methods, loops and normal Source/Data bindings.
Native HTML reference lessons deliberately keep native controls. Complete
composition examples demonstrate applications; the first HTML lesson stays tiny.

<a id="ge-015-010"></a>
## 010 · Evidence and limits

- Every catalogue entry and its companion lesson now has a concrete trial.
- All 93 initial desktop presentations were inspected in the local Python gallery.
  Changed layouts were revisited; screenshots are local review evidence.
- All 93 pages were captured at 390 × 844 and checked for document-level horizontal
  overflow. Representative mobile screenshots were inspected; these geometry
  checks do not certify every hidden panel or every real touch device.
- Desktop comparison uses 1100 × 800; one gallery check uses 1280 × 900 in light
  mode. Dark previews, light gallery presentation, Typst compilation and selected
  interaction checks complement the automated runtime/parity suites.
- Multi-region border laboratories retain a useful canvas width and scroll only
  that canvas on narrow screens. They do not automatically rearrange their regions.
- Reference catalogues (native forms, validation, advanced controller cases) remain
  longer lessons. They are not claimed to be single-screen demonstrations.
- The code/Source parity suite covers all catalogue lessons; the overview suite
  covers the branch introductions separately. Redundant full-catalogue comparisons
  were removed. Python runtime checks and strict documentation/export checks are
  recorded in GC-070-2035 after completion.
- Owner visual acceptance remains pending. No framework implementation or
  dependency source was modified; no package or site was published.

<a id="ge-015-015"></a>
## 015 · Catalogue ledger

Every row received the initial desktop review, narrow-screen capture and a concrete
learning trial. The notes identify particular presentation work; “Retained” means
the existing teaching structure was inspected, not mechanically restyled.

| Key | Lesson | Presentation note |
| --- | --- | --- |
| e01 | Your first page: headings and text | Retained; trial text clarified. |
| e02 | Text and links | Retained; trial text clarified. |
| e03 | Ordered, nested and definition lists | Retained; trial text clarified. |
| e04 | Semantic page | Retained; trial text clarified. |
| e05 | Tables with headings and totals | Retained; trial text clarified. |
| e06 | Native form controls | Native controls grouped into small authoring methods. |
| e07 | Expandable sections and progress indicators | Retained; trial text clarified. |
| e08 | Draw basic SVG shapes | Theme-colored ellipse has a visible outline. |
| e09 | Compose an SVG scene | Repeated SVG helpers; unnecessary tree collection removed. |
| e10 | Cards with icons | Retained; trial text clarified. |
| e11 | Static report | Chart and exact table compared side by side. |
| e12 | Build a complete event page | Compact hero and section spacing. |
| w01 | Text fields: live updates and labels | Secondary settings collapsed; field spacing simplified. |
| w02 | Checkbox: a boolean value | Secondary settings collapsed; field spacing simplified. |
| w03 | Radio group: choose one value | Secondary settings collapsed; field spacing simplified. |
| w04 | Multiline text fields | Secondary settings collapsed; field spacing simplified. |
| w05 | Password fields | Secondary settings collapsed; field spacing simplified. |
| w06 | Individual radio buttons | Removed duplicate option labels. |
| w07 | Choose and bind a color | Secondary settings collapsed; field spacing simplified. |
| w08 | Horizontal slider: range and steps | Secondary settings collapsed; field spacing simplified. |
| w09 | Vertical slider: orientation and values | Secondary settings collapsed; field spacing simplified. |
| w10 | Numeric fields: format and constraints | Secondary settings collapsed; field spacing simplified. |
| w11 | Date fields: entry and display formats | Secondary settings collapsed; field spacing simplified. |
| w12 | Time fields: entry and display formats | Secondary settings collapsed; field spacing simplified. |
| w13 | Search a list and select a value | Secondary settings collapsed; field spacing simplified. |
| w14 | Load choices with a browser callback | Secondary settings collapsed; field spacing simplified. |
| w15 | Combine free text and suggestions | Secondary settings collapsed; field spacing simplified. |
| w16 | Checkbox group: select several values | Secondary settings collapsed; field spacing simplified. |
| w17 | Inline and popup calendars | Calendar label follows the theme accent. |
| w18 | Validate required values and text length | Secondary settings collapsed; field spacing simplified. |
| w19 | Arrange fields with formlet | Secondary settings collapsed; field spacing simplified. |
| w20 | Group fields and copy typed Data | Retained; trial text clarified. |
| w21 | Show a boolean as a switch | Retained; trial text clarified. |
| w22 | Buttons: icons, labels and commands | Native command sizes to its content. |
| w23 | Toggle buttons and selection state | Retained; trial text clarified. |
| w24 | Dropdown buttons and command menus | Retained; trial text clarified. |
| w25 | Validation rules, warnings and callbacks | Retained; trial text clarified. |
| w26 | Browse hierarchical Data with a tree | Retained; trial text clarified. |
| w27 | Customize tree labels and row styles | Retained; trial text clarified. |
| w28 | Tree icons and computed captions | Retained; trial text clarified. |
| w29 | Copy tree nodes with drag and drop | Title describes copying, not reordering. |
| b12 | Load example data and replay field edits | Retained; trial text clarified. |
| b01 | Bind values with absolute and relative paths | Retained; trial text clarified. |
| b02 | Change the current record with datapath | Retained; trial text clarified. |
| b03 | Initialize values: defaults and dataSetter | Defaults/setters and resulting Data compared side by side. |
| b04 | Edit shared Data with native fields | Retained; trial text clarified. |
| b05 | Bind boolean and single-choice values | Choices and their boolean readout grouped. |
| b06 | Control styles and visibility from Data | Controls and styled result compared side by side. |
| b07 | Update SVG from Data | Geometry controls beside the SVG. |
| b08 | Defer structural updates with freeze | Corrected freeze explanation: Data bindings remain live; structural changes wait. |
| b09 | Build a form with shared Data | Retained; trial text clarified. |
| b10 | Bind SVG geometry and color | Geometry controls beside the SVG; outlined ellipse. |
| b11 | A complete page driven by Data | Compact hero, separated checkbox labels. |
| c01 | Calculate a value with dataFormula | Retained; trial text clarified. |
| c02 | React to Data changes with dataController | Small methods for independent triggers; responsive comparison grid. |
| c03 | Organize behavior in a Logic class | Retained; trial text clarified. |
| c04 | Use short inline expressions | Retained; trial text clarified. |
| c05 | Call methods on a Source node | Retained; trial text clarified. |
| c06 | Run a controller from a button | Retained; trial text clarified. |
| c07 | Handle browser and component events | Clickable event chips have a visible shape and theme colors. |
| c08 | Combine inputs, calculations and server calls | Named stages; local form and SVG result compared together. |
| c15 | Start and dispose page behavior | Retained; trial text clarified. |
| c16 | Project attributes and preview HTML | Retained; trial text clarified. |
| c18 | Publish and subscribe to messages | Retained; trial text clarified. |
| c19 | Exchange messages between frames | Reply is shown in the child frame only. |
| c20 | Confirm actions and target references | Retained; trial text clarified. |
| c21 | Run immediate and delayed button actions | Retained; trial text clarified. |
| c22 | Transform bound values with pointer expressions | Retained; trial text clarified. |
| c23 | Calculate a room estimate | Semantic theme colors replace the forced light surface. |
| c17 | Export and restore typed Data | Retained; trial text clarified. |
| c09 | Define and call a server endpoint | Retained; trial text clarified. |
| c10 | Call the server when a value changes | Retained; trial text clarified. |
| c11 | Call the server from a button | Retained; trial text clarified. |
| c12 | Load a remote Source fragment | Retained; trial text clarified. |
| c13 | Cache remote fragments | Retained; trial text clarified. |
| c14 | Fetch Data with dataRemote | Retained; trial text clarified. |
| l01 | Border regions and splitters | Retained; trial text clarified. Readable canvas on narrow screens. |
| l02 | Nested borders and layout designs | Retained; trial text clarified. Readable canvas on narrow screens. |
| l03 | Rounded borders and popups | Retained; trial text clarified. Readable canvas on narrow screens. |
| l04 | Drawers: handles, content and retained Data | Retained; trial text clarified. Readable canvas on narrow screens. |
| l05 | Nested regions playground | Size controls are collapsible; named controls/workspace methods. Readable canvas on narrow screens. |
| l06 | Border events and controllers | Retained; trial text clarified. Readable canvas on narrow screens. |
| l07 | Tabs: select, close and retain content | Primary exercise first; options, events and tab-style catalogue collapsible. |
| l08 | Switch pages in a single stack | Retained; trial text clarified. |
| l09 | Compare desktop and touch themes | Retained; trial text clarified. |
| code_mirror | Edit source code with CodeMirror | Secondary language/state options collapsible. |
| code_mirror_options | Configure language, wrapping and editor options | Secondary language/state options collapsible. |
| html_editor | Edit HTML: source, preview and rich text | Formatted the initial HTML source for reading. |
| markdown_editor | Edit Markdown: source, preview and rich text | Retained; trial text clarified. |
| typst_editor | Edit Typst and generate a PDF | Responsive Source-authored grid stacks code and preview on narrow screens. |
| e13 | Live Source playground | Retained; trial text clarified. |
| color_maker | Color Maker: one block, three contexts | Existing reusable RGB helper and selected-block floating palette retained. |
| sieve | Sieve of Eratosthenes: animate reactive Data | Existing timer/Data/binding example retained; no direct DOM animation. |


<a id="ge-015-080"></a>
## 080 · Tray workspace release candidate (2026-10-26)

Owner requested a trayPane lesson with a menu toolbar, mixed cards and explanations
of selection, movement, layers, grid and Data Bag layout snapshots, followed by
checks and a coordinated release including the servers. Added Tray workspace to
Containers and layout: Python-first helpers, equivalent JavaScript, initial TYTX
layout, visible short instructions and an Explanation guide. The wide workspace
scrolls on narrow screens; it does not compress or hide the card contents.

Chromium and WebKit checks confirm real title dragging, restoration of position,
size, layer, rotation, scale and selection, retained widget identity and field
editing while locked. Core fixtures separately qualify snapping, contact,
rectangle/group selection and complex nested layout. DOMPurify matches the core's
patched version. Documentation stages 110 runnable lessons and validates links.
Publication remains pending until the coordinated release checks complete.

Final rebuilt candidate: all 296 JavaScript tests pass after integrating the shared
Toolbox parser through core. The tray browser checks retain widget identity,
restore all geometry and keep field editing available when the layout is locked.


Release-gate follow-up: all 110 catalogue lessons pass their interactive browser
checks through both Python and JavaScript hosts, including the new window, menu,
Color Maker, sieve and tray lessons. Checks now follow the shared Labelbox copy
action and the visible lesson captions. The mobile-artifact regression uses the
stdlib unittest runner required by CI. File-export theme messages compare against
the opaque `null` event origin while retaining parent/registered-frame ownership
checks; HTTPS checks remain exact-origin. The serverless file gallery passes all
111 exported examples with no HTTP(S) requests. No package has been published yet.


Publication (2026-10-27): v0.3.17 is consolidated on main and available on npm and
PyPI. The release workflow passed all eight verification jobs, built both
packages and published the GitHub release. All 297 JavaScript tests and all 31
stdlib Python tests pass; each of the 110 lessons passes interactive checks
through both language hosts. The public mobile profile is preserved as recorded
in GE-020 and the deployment operations guide.


<a id="ge-015-085"></a>
## 085 · FrameGrid gallery preview — 2026-10-28

Owner requests the grid in the gallery with theme selection outside the example,
then supplies the Studio orders PoC as the visual reference. The Python-first
menu-15 lesson composes frameGrid, twelve Bag attribute rows, three column groups
and shared top/bottom menu bars. Its adjacent JavaScript is Source-equivalent.
Example commands update the first price and remove the last row; the count uses
a Data formula. Line numbers and amounts are ordinary sample fields.

The isolated development preview uses the matching core worktree frame-grid,
including its prepared grid collection. Existing gallery theme controls own theme,
palette and light/dark selection; there are no example-specific theme controls.
Column headers use the light surface/ink pair and centered group captions.

Verified: gallery build; 11 Python build/command tests plus 14 subtests; 18 JS
catalogue/feature tests; lesson Source parity; Chromium and
WebKit each exercise five themes in both modes, retained grid/row identity,
header/body separation and both Data commands, without page errors. Preview:
http://127.0.0.1:64551/, Menus and toolbars → FrameGrid.

Owner visual acceptance remains pending. Colored groups, multiline struct styles
and the proposed floating configurator require the next bounded contract; no
configurator or grid editing is claimed here. No publication or deployment.


<a id="ge-015-090"></a>
## 090 · Legacy grid appearance and column gestures — 2026-10-28

Owner requests SVG and a richer appearance, then draggable/resizable columns
writing the struct. The split-band screenshot and instruction to copy the legacy
mechanism settle independent column order and group membership. The lesson now
uses SVG commands/title, theme-variable background/color on groups and legacy
white_space on notes. Header captions share a baseline; multiline rows determine
their own height. Drag and resize are core behavior, not application event wiring.

The Data struct follows legacy view_0.rows_0 and info.columnsets. The Python
colgroup/column syntax remains. Changes can be inspected through the existing
Inspector; reload restores initial sample Data. Chromium/WebKit validate themes,
retained rows, SVG, multiline heights and ordinary commands; core qualifies the
actual drag/resize and group split/join. Source parity passes. Visual acceptance
is pending. The earlier open style questions are resolved by legacy properties;
configurator and direct cell editing remain outside this increment.


<a id="ge-015-095"></a>
## 095 · Borderless icon toolbar — 2026-10-28

Owner requests lower, more rounded group bands and a borderless SVG toolbar with
subtle hover. The lesson now uses menu labelPosition=tooltip and iconSize=20,
removes explicit command borders/surfaces and reduces top-bar padding. Existing
accessible names, tooltips, hover/focus and overflow are retained. Core fixes the
group-spacer height and supplies shorter theme bands with radius-lg upper corners.
Build, Source parity and Chromium/WebKit theme/command checks pass. Final Mimi
inspection confirms 20px bands, 5px corners, transparent idle buttons and subtle
hover. The page remains available at the local gallery; visual acceptance pending.


<a id="ge-015-100"></a>
## 100 · Neutral grid column headers — 2026-10-28

The owner requests conventional gray headers distinct from the surrounding theme
surface. The matching core supplies neutral light/dark header tokens, separators
and subtle relief. The example's group colors and toolbar remain theme-driven.
Both browsers pass all ten theme/mode combinations with retained rows and working
commands; Mimi light/dark screenshots confirm header/frame distinction. The line
number remains a data field; explicit row-header semantics are not implemented.


<a id="ge-015-105"></a>
## 105 · FrameGrid row headers — 2026-10-28

menu-15 enables the core rowHeaders parameter and removes the ordinary line
column. Generated ordinals use the gray header theme and follow row removal.
Chromium/WebKit verify matching header colors and numbering across the existing
five-theme/two-mode checks. Python/JS Source parity passes. Individual manual row
height dragging is requested but not yet implemented: ownership across grids is
awaiting the owner's answer. No example-level event or geometry state is added.


<a id="ge-015-110"></a>
## 110 · Independent row height — 2026-10-28

The owner clarifies that separate grid rows can display the same data; their
heights are independent presentation. This resolves §105's pending question.
menu-15 enables rowResize alongside rowHeaders. The core handles bottom-edge
resizing, keyboard adjustment, cancel and double-click/Home reset; examples add
no event wiring or geometry state. Python/JS Source parity and Chromium/WebKit
multiline resize/reset, neighbor-row stability and five-theme/two-mode checks pass.
Preview remains http://127.0.0.1:64551/. Reload FrameGrid to load the new component.


<a id="ge-015-115"></a>
## 115 · selfDragRows opt-in withheld — 2026-10-28

The requested opt-in row-reorder increment is drafted in core but not enabled in
menu-15: Bag.move's del/ins sequence recreates the moved row and loses its manual
height. Core GC-375 §060 and PORT-0026 record the reproducer and pending Bag JS
scope authorization. Browser drag assertions are prepared but the feature is not
qualified or accepted; §110's existing resize behavior remains the live example.


<a id="ge-015-120"></a>
## 120 · Logical ordering investigation — 2026-10-28

Owner proposes a precomputed order attribute and asks to examine header sorting.
Core GC-375 §065 separates rowidx, counterField, sortedBy and filtered indexes.
The earlier claim that Bag JS must be corrected before any drag was too broad:
view-only order can preserve the Bag unchanged. selfDragRows stays inactive until
rank ownership and drag/sort interaction are agreed. No new gallery behavior or
browser qualification is claimed by this investigation.


<a id="ge-015-125"></a>
## 125 · FrameGrid indexed sort and self row drag — 2026-10-28

Core GC-375 §090 implements the authorized Bag collection store. FrameGrid now
enables selfDragRows in Python and the mirrored JS authoring. Header click sorts;
Shift-click adds criteria and shows their priority. Manual drag changes node
indices and clears sort criteria without physically moving Bag nodes. Existing
row headers, independent heights, themed bars and multiline content remain.
menu-15 source parity passes. The live gallery passes Chromium/WebKit checks for
five themes × light/dark, commands, identity, row resize, indexed drag and typed
multicolumn sort. Core records the independent WebKit native-drag/pointer-cycle
limitation; no application workaround is introduced. Owner acceptance is separate.


<a id="ge-015-130"></a>
## 130 · Separate Grid section and progressive lessons — 2026-10-28

Owner requests a separate Grid entry in the gallery index with examples from
simple to complex. Implemented `05-grid`: basic Bag-value rows; attribute rows
with typed cells and zero/false examples; column groups/multiline notes/row heights;
multicolumn sort and manual indexed drag; two grids sharing order but independent
heights; complete FrameGrid. The first five are new lessons (`grid-01`–`grid-05`).
FrameGrid is relocated, not duplicated; its stable `menu-15` key remains. Source,
Data, Markdown, mirrored documentation, catalogue, feature links and inventory
expectations are aligned. The common catalogue has 117 lessons and 145 routes.
No core behavior, dependency source or authoring API was changed.

Verified: six Python/JS Source parity checks; 23 index/build/feature JS checks;
26 Python tests and 26 subtests for gallery, navigation, build, modules and menus.
The progressive-family browser check exercises all six entries in Chromium and
WebKit, including typed values, grouped headers, numeric multicolumn sort, indexed
drag without physical Bag movement, shared ordering and independent row heights.
The relocated FrameGrid is also checked through its existing theme/command test.
The initial broader gallery JS run was stopped after its unrelated interaction
checks became slow; its catalogue expectation failures were corrected and the
23 affected index/build/feature checks rerun successfully. No complete gallery JS
suite pass is claimed for this increment. Implementation and bounded verification
are separate from owner's acceptance of the live result.

Final browser receipts confirm both engines and the relocated FrameGrid across
five themes in light/dark mode, including commands, resize, indexed drag and sort.
Receipts and the final index screenshot are retained under core PORT-0026
verification/grid-family-*. No deployment or framework change is implied.


<a id="ge-015-135"></a>
## 135 · Grid examples inherit browser locale — 2026-10-29

Owner: “allora togli il locale da tutti gli esempi grid e lascia quello del browser”.
Removed the explicit en-GB locale from all six Grid lessons in both Python and
JavaScript. They inherit the existing browser locale/time-zone defaults; no core
behavior changed. Six source-parity checks pass. Chromium and WebKit both verify
all six pages with it-IT, including price display 89,90 and no page errors. The
local gallery was rebuilt and restarted on port 64551.


<a id="ge-015-140"></a>
## 140 · FrameGrid collection search — 2026-10-29

The owner approved filtered in the core collection store and FrameGrid searchOn,
with the legacy all/column menu and typed comparisons (core GC-375 §115). The
sixth Grid lesson enables searchOn in both Python and JS and explains regex text,
numeric/date comparisons, clear, sort and hidden-row-preserving drag. It still
inherits browser locale; no app-local filter or DOM handler is introduced.

The gallery bundle was rebuilt against the frame-grid core worktree. The live
Python lesson passed an all-column search in the in-app browser. Core verification
covers both row modes, typed search, invalid drafts and clear retaining sort in
Chromium/WebKit. Preview: http://127.0.0.1:64552/ → Grid → FrameGrid. The existing
64551 server belongs to a separate release worktree and was left untouched.
No publication or deployment; owner visual acceptance remains separate.


<a id="ge-015-145"></a>
## 145 · Two independent grid views — 2026-10-29

Owner explicitly approved separate per-grid ordering and filtered over shared
data and requested the gallery demonstration. The fifth Grid lesson now has two
FrameGrids/search bars using the same Bag nodes, with different initial mixed
sorts and filters. A shared quantity update changes each result according to its
own criteria. Instructions explain click, Shift-click, ascending/descending and
priority badges. Both authoring languages match; browser locale is inherited.
The catalogue and ordering/FrameGrid explanations reflect core GC-375 §120,
superseding the earlier shared index/filter wording. No application-local sorting,
filtering or DOM handlers were added. The adjacent Logic only updates sample Data.

Verification: gallery bundle built; all six Grid Source/page-option parity checks
pass. Live gallery shows distinct initial results, shared update and independent
search. Core verification: 1,331 JS tests, 19 Python tests, Chromium/WebKit.
Preview http://127.0.0.1:64552/ → Grid → Two grids, independent views.
Implementation and verification complete; owner visual acceptance separate.


<a id="ge-015-150"></a>
## 150 · Dedicated search lesson — 2026-10-29

Owner requested a more polished search tool and a standalone explanatory example.
The seventh Grid lesson, Search · text, numbers and dates, now uses one FrameGrid,
eight typed rows and three guide cards. The Explanation tab lists exact expected
results and explains column scope, comparisons, invalid drafts, clearing and sort
preservation. Python-first authoring and equivalent JS use the shared searchBox;
there is no page-local search logic or component CSS override. Browser locale and
gallery themes are inherited. Core GC-375 §125 records the rounded search capsule,
internal lens and conditional internal clear button.

Verified: gallery/core builds; seven Grid Source/page-option parity checks; eight
navigation/sample-data tests; core focused 52 tests; Chromium/WebKit; live gallery
lamp (two rows), date >= 2026-10-15 (five rows) and clear. Static sample data uses
the canonical TYTX serializer and passes Data Bag decoding checks. Preview:
http://127.0.0.1:64552/ → Grid → Search · text, numbers and dates.
Implementation and checks complete; visual acceptance separate. No publication.


<a id="ge-015-155"></a>
## 155 · Contextual search instructions — 2026-10-29

Owner rejected the halo and syntax examples inside the field. Core GC-375 §130
now provides neutral focus, a distinct column-label background and a circled
information button opening instructions for the selected type. The dedicated
lesson remains; its explanation reflects the new instructions interaction.
Core tests and Chromium/WebKit pass; live gallery appearance and info click
verified. Owner visual acceptance remains separate.


<a id="ge-015-grid-editing-20261101"></a>
## Grid editing gallery trial — 2026-11-01

Owner requested activating the gallery with an editable grid to try validation
and preservation of drafts/errors across scrolling. Added grid-10, Editing ·
drafts and validation, with matching Python/JavaScript Source, a shared 1,000-row
Bag fixture, a form-owned session, required text, nonnegative quantity, multiline
notes and a read-only 1.5-second validation endpoint. Local accept/restore and
session status use the existing core contract. No database writes or application
DOM/scroll machinery. The lesson inherits gallery appearance and browser locale.

The browser build now resolves prepared collection dependency specifiers through
an explicit artifact map, as the browser does. It does not modify prepared bytes
or replace dependencies with alternate source implementations.

Verified: standard gallery build; all 157 Python route subtests; 9 catalogue tests;
focused JS catalogue/new-page tests; actual hosted lesson in Chromium and WebKit
(draft/error scroll retention, async completion without editor, local acceptance);
actual gallery index navigation to grid-10. Screenshot visually reviewed.
The wider JS example run also exposed a failure in g06 (card-guide validation
message), outside this gallery activation task; it is not reported as a clean
whole-gallery qualification. The two failures belonging to this addition (route
count and JS column field syntax) were corrected and their tests rerun successfully.
Gallery is served locally on 61509 using the database-local-integration core.
Owner acceptance remains pending. No publication or deployment.


<a id="ge-015-editing-reports-20261101"></a>
## Shared editing reports and arrow navigation — 2026-11-01

The Python/JavaScript grid-10 declarations now add the reusable `editingStatus`
component in the session toolbar and document error/change navigation and arrows.
There is no application state journal or DOM event wiring. The paired guide
explains original/current values, filtering, shared form entries and async errors.
Core/gallery builds and both live-browser scripts passed in Chromium and WebKit:
`verify_grid_editing_browser.mjs` and `verify_editing_reports_browser.mjs`.
The latter checks visible reports, original/current values, offscreen focus,
vertical arrows, async completion and clearing after local acceptance.


<a id="ge-015-grid-caret-boundaries-20261101"></a>
## Caret-boundary navigation — 2026-11-01

The grid-10 Python/JavaScript instructions and paired guide now explain Left at
text start and Right at text end. The shared browser verification exercises native
caret movement, selections, boundary navigation, filled destination cells and
invalid-draft restoration in Chromium and WebKit. No page-specific keyboard code
was added; this behavior belongs to the core GridCellEditor.


<a id="ge-015-editing-consolidation-20261101"></a>
## Common-base editing qualification — 2026-11-01

The shared runtime checkpoint was qualified separately from Grid/Form. The
previous g06 failure was a synchronous test expectation for a now-lazy Markdown
renderer; guide opening and recreation now await docReady. The explanation test
also waits for its actual rendered heading. All 355 gallery cases passed across
the complete run and the two affected reruns.

With shared Grid/Form integrated, 129 catalogue/example tests, 9 Python catalogue
tests and grid-10 Python/JS Source parity pass. Live Chromium and WebKit pass
drafts/errors, async validation after scrolling, reports with original/current
values, focus restoration and cell navigation. The gallery index reaches grid-10.
The navigation probe accepts GALLERY_URL like the other browser probes.
Public documentation validates 128 lessons and five paired guides.

Preview: http://127.0.0.1:61515/pages/05-grid/10_editing. Remote Edit remains off.
This is local consolidation only; publication and owner acceptance remain separate.


### Common release qualification — 2026-11-01

All 132 common catalogue pages pass the targeted browser checker on both Python
and JavaScript. The new Grid editing, Visual Source, uploader, attachment and image
lessons now have observable behavioral checks. The test hosts serve lazy Markdown;
widget engines remain deferred. No production runtime workaround was added.
Gallery tests: 374 JavaScript passed; 130 Python passed, one skipped, 201 subtests.
Strict documentation checks cover 132 executable lessons and local links/anchors.
Uvicorn verifies metadata upload and reusable attachment workflows separately;
other HTTP adapters do not yet expose binary transfers. Packed wheel/npm catalogues
were installed and checked. Evidence: /private/tmp/gramlot-release-20261101/.

Owner authorized aligned publication, now 0.3.26 after the unpublished core 0.3.25
candidate stopped on an inspector qualification import. Remote Edit stays disabled,
Invoice application excluded; no TestFlight upload. Public deployment is pending.

The next requested teaching revision is separate: essential Python, explanations
in Markdown, dedicated blocks/tabs for parameter variants and reusable methods.
It must retain full feature coverage; this qualification does not claim that the
132 examples have already received that new editorial pass.


### Essential examples and visible variants — 2026-11-01

Owner request: keep Python essential, move explanations to Explanation, and
retain parameter variants in dedicated blocks or tabs. The owner explicitly
added: “dove ci sono molte varianti o parametri arricchisci mettendo le varianti
in blocchi o tab dedicati”. This teaching pass is separate from the qualified
release checkpoint; it changes examples and their checks, not the runtime.

The common catalogue contains 132 lessons. The first pass removes duplicated
headings and instructional prose from 121 Python/JavaScript pairs, keeping
semantic HTML/SVG content, bound output, controls and actionable Source targets.
Validation now has four named blocks and window behavior has three distinct
launch cards. Reusable methods expose the feature being taught; shared bindings
remain shared where comparison is the lesson. Companion Markdown keeps the
walkthrough. Tests caught two essential nodes initially mistaken for prose:
the bound amount tooltip and the heading modified by the Source playground.
Both are retained. The Mela probe now waits for its real editable field.

Six database pages keep their query/endpoint behavior, with narrative in Markdown.
The resident customer grid separates toolbar, measurements and column declarations
from its data/selection composition. Six PageStore/Kajenn lessons move duplicated
instructions into their existing explanations; directory introductions and nested
frame labels remain because they identify the navigation or frame being taught.
Application compositions and server-side providers are not treated as removable
lesson prose. No dataSelection/dbQuery API is invented for this cleanup.

Verification so far: Python 130 passed, one skipped, 201 subtests. All 132 common
lessons pass the Python browser run. JavaScript suite, JavaScript browser run,
strict documentation and final layout checks are in progress. The first JS run
had an incorrect Python executable environment; it is not qualification evidence.
The corrected run uses the same Python environment as the host. Host-only lesson
changes still require their adapter checks. Do not claim this revision published
or fully qualified until those checks complete.


Verification completed for this editorial pass: 374 JavaScript tests; 130 Python
tests, one skipped, 201 subtests; all 132 lessons in both Python and JavaScript
browser hosts; four validation blocks at 390px and 1200px in Chromium/WebKit.
The guide lesson additionally checks both static guide bodies loaded from TYTX,
its reactive delivery guide and retained draft after Source reload, including
the documentation export opened from file in Chromium. Three sample-data tests
and the final guide Source parity check pass. Strict docs cover 132 executable
lessons and five paired guides. Ten host contracts pass; real SQLite read/save/
rollback and PageStore family/binder/publication checks pass Chromium/WebKit.

A full JS browser pass initially timed out on the delivery guide under concurrent
checks; isolated Python/JS checks and the subsequent complete 132+132 pass succeeded
with the same runtime. No retry or timeout workaround was added to product code.
The temporary data writer also exposed an invalid extra newline after the TYTX
type suffix; the fixture now uses the exact serializer output.

This is a verified first editorial pass, not a claim that every complex application
example has reached a final design. The 132 common lessons keep their catalogue
and feature coverage. The 29 other ordinary modules include navigation introductions;
21 trial modules also include providers/composition helpers; these are not 50 extra
lessons to strip indiscriminately. Invoice application remains outside scope.
Evidence includes gallery-teaching-review-results.json and essential-*.log in
/private/tmp/gramlot-release-20261101/. Publication of this separate revision has
not been performed; the frozen release remains unchanged.

### Teaching revision publication — 2026-11-01

Owner authorized publishing the simplified examples after completing the server release and public gallery verification. Prepare examples 0.3.27 from the verified teaching revision, keeping core and servers at 0.3.26. Existing 0.3.26 tags and artifacts remain unchanged. The release workflow must repeat its package, documentation and browser checks before publishing; the hosted-gallery reconciliation must then verify both public hosts and preserve the mobile module with Remote Edit disabled. Publication and deployment are pending.

### Nested catalogue deployment correction — 2026-11-01

The public deployment rehearsal rejected `07-tools/02-advanced`: the host adds the IDE under the existing Tools topic, and navigation incorrectly required the common nested branch to exist under the last registered host directory. The candidate was rolled back before promotion; the prior public generation stayed active. Both Python and JavaScript now collect each existing branch from its own registered root. They continue to reject traversal, escaping symlinks and missing directories. Six Python navigation tests (four subtests) and six JavaScript navigation tests pass, including new shared-topic nested-branch and containment regressions. Complete Python traversal with the actual four public database catalogues and staged IDE passes all 43 directories.

Examples 0.3.27 publication was cancelled before artifacts were released. Its tag is preserved; 0.3.28 includes the teaching revision and this necessary deployment correction. Core and servers remain 0.3.26. Repeat the full release gates and public promotion checks.

### Public release closed — 2026-11-02

Core and Python/JavaScript/serverless/create packages 0.3.26 are published. Examples 0.3.28 publishes the essential-code revision and the nested catalogue overlay correction; 0.3.27 was cancelled before package publication and its tag was not rewritten. Examples publication 41353925684 passed all 13 jobs: 375 Node/Bun tests, Python 3.11/3.12 and main-core verification (100 tests plus 201 subtests per Python run), 132 Python and 132 JavaScript browser lessons, strict documentation and package contents checks.

Hosted reconciliation 41355687474 succeeded. Active generation 20261101T221241Z records core/servers 0.3.26 and examples 0.3.28. Candidate and public HTTPS checks passed on both hosts; the file-based serverless export passed the 25-page component/binding/validation smoke checks. Public Asqueel checks passed dependent selectors, resident grids, JSONL and cached selection/search/sort, including 410429 server rows with 200 rows in the browser. Proxy trust, restricted database access, independent cache owners and cleanup also passed.

The public Python and JavaScript validation pages visibly show the four reusable variant blocks. The public Tools/Advanced tools branch opens correctly alongside the host IDE. Mobile catalogue and SQLite page return HTTP 200 over HTTPS; the catalogue remains native-only and includes SQLite. Remote Edit stays disabled. No TestFlight publication or Invoice application integration was performed. Native plugin behavior on a physical iPhone is not claimed by these web checks.

Evidence: /private/tmp/gramlot-release-20261101/ (publication JSON/logs, deploy-0328-complete.log, public-0328-receipt.json and public-mobile-0328.json). Both public galleries are ready; reload existing browser pages after the generation change.


<a id="ge-015-mobile-catalogue-release-20261102"></a>
## Mobile catalogue opt-in publication — 2026-11-02

Owner: “possimo aggirnare cosi la gallery pubblica ?” authorizes publishing the
verified optional mobile catalogue. Examples 0.3.29 adds Show mobile examples
in Settings, persisted in gallery Data/localStorage; native iOS/Android visibility
remains automatic. Existing broker ownership/origin checks, resource cleanup and
backend prerequisites remain enforced. Browser panels state that native device
features require the app. Hiding the catalogue preserves open frames and edits.

Local implementation passed 48 gallery/module JS tests, ten Python tests and
eight subtests, plus a browser opt-in/reload/hide test with retained Notes and
UNAVAILABLE for native appinfo. Publication CI repeats full release qualification.
The release excludes concurrent grid and checkbox work; core/servers are unchanged.
Public activation remains pending until publication and deployment gates pass.


<a id="ge-015-public-server-lessons-20261102"></a>
## Public server lessons — 2026-11-02

Examples 0.3.29 and deployment 20261102T111606Z passed publication and public
mobile opt-in checks. Owner then requested PageStore and all eligible lessons,
using the existing invented Hetzner database: “usa sempre qyel db : sono dati
inventati”. The exact column grant was approved with “Sì, abilita nome ed email”.

Prepared 0.3.30 mounts existing PageStore, Kajenn/Asqueel and base Chat catalogues
in the Python deployment. It adds the host model mapping and updates only the
name/email fields with a separate primary-key argument. No new core/server API,
Invoice application, native push backend or TestFlight upload is included.
Remote Edit remains disabled. The database role has column-level UPDATE only for
account_name/email; the database gate verified update/rollback, denied other
business writes and preserved administration-table isolation.

Checks before publication: Python gallery/page/module tests (14 passed, 183
subtests), deployment tests (32 passed, one skipped), browser Chat echo and
interactive Source. The deployment browser gate now exercises PageStore frames
and connected windows, customer validation/save/reload/restoration, and Chat.
The isolated Hetzner browser candidate passed all those checks, including
410,429 XL rows with 200 resident browser rows. Customer values were restored.
Public activation remains pending release CI and post-promotion checks.


### Publication verified — 2026-11-02

Examples 0.3.30 is published on npm, PyPI and GitHub. Publication workflow
41474224564 passed every required job. Deployment 41477287849 succeeded on retry:
the first attempt stopped before promotion because npm metadata preceded tarball
availability. No package version or tag was rewritten.

Active public generation: 20261102T161146Z, examples 0.3.30 and core/servers
0.3.26. Candidate and public HTTPS checks passed on both galleries; the file-based
export passed its browser checks. PageStore binding/validation, direct/nested
frames and connected windows passed. Customer validation, save/reload, restoration
of original values and unknown-ID preservation passed against test_invoice_pg_xl.
Chat echo, interactive Source and reset passed. XL cached selection verified
410429 server records and 200 browser rows. Manual public browser navigation
shows all three new catalogues; typing quantity 4 updates both client copies and
the server total to 50. Remote Edit remains disabled; mobile resources preserved.

Known remaining gap: real binary uploads are unavailable on the published Kajenn
and JavaScript hosts. Documented in GE-030 §045; component mount tests do not
qualify host upload transport. Invoice application and TestFlight remain outside
this publication. Deployment evidence: workflow 41477287849 and local
/private/tmp/public-lessons-deploy-success.log.


<a id="ge-015-grid-form-consolidation-20261102"></a>
## Grid/Form consolidation — 2026-11-02

Accepted local grid-10 update: shared text/editor max_height, complete validation
at confirmation, and a button demonstrating an invalid unopened row. Keep the
published minimal Python/JS layout; instructions belong in the Markdown lesson.
Named client logic awaits session.validate() before local accept(). No DB writes.
The sample remote validator delays only the demonstrably invalid reserved value,
so a complete valid scan is not artificially delayed for every row.

Fresh Python/JS Source parity passed. Chromium and WebKit passed complete scans
without unopened editor construction, offscreen error navigation/correction,
local acceptance, the shared 96px cap, internal scroll and virtualization. Core
qualification passed 1,710 JavaScript and 29 Python authoring tests. Both builds
passed. Original source files and untracked browser checks are backed up.
The shared examples checkout remains because it contains other work and previews;
no Invoice integration, push or deployment was performed.


<a id="ge-015-uploader-editable-sections-20261102"></a>
## Uploader and editable-grid sections consolidated — 2026-11-02

Owner requested “si ma farei una sezione uploader”, clarified that uploading is
an input widget rather than a tool, and requested “io farei una sezione grid
editabili” in the uploader chat. The reviewed navigation-only delta places
Uploader after input widgets and Editable grids after Grid. Existing stable
lesson keys and feature links remain; direct URLs use 01-uploader and
05-grid_editable. Old route aliases were not introduced. The current simplified
Python/JS examples, lesson text and data are moved byte-for-byte rather than
replaced with the older candidate's versions. Visual Editor remains in Tools.

Python/JS catalogue, navigation, uploader and feature checks verify the moved
lessons. This is common-base consolidation, not package/site publication or a
claim that all public HTTP hosts implement binary transfer. Original authored
changes are preserved in the private cleanup recovery directory. Invoice stays
outside this tranche.


<a id="ge-015-primary-consolidation-20261103"></a>
## Primary checkout reconciliation — 2026-11-03

Owner authorized comparison against primary main, consolidation of valid residuals,
and recoverable retirement of superseded copies; Invoice remains excluded.
Merged the two reviewed common-base changes with the seven newer public commits,
retaining mobile visibility, PageStore/DB/chat lessons and the minimal examples.
Both independent review-log additions were retained. The LLM coverage mirror now
links the four moved lessons. The twelve moved Uploader source/data/lesson files
are byte-identical to their published predecessors; this move adds no host upload
capability or route aliases.

Verification on the merged source: 100 Python tests; all 379 JavaScript cases
covered by the full run and the corrected 160-case Python-backed rerun (the first
run used a Python executable without Bag/TYTX). Browser build passed. Chromium
and WebKit passed complete resident validation without constructing unopened
editors, offscreen error correction and acceptance, capped display/editor height,
inner scrolling and virtualization through the actual Uvicorn gallery adapter.
The older bare test server could not serve the dual-use page module as JavaScript;
that harness failure is not counted as gallery qualification.

Original histories are preserved in a verified bundle. This is local main
consolidation, not a package publication or deployment. Incomplete old checkouts
remain while active previews or dependency links still use them.

<a id="ge-015-tree-checkboxes-20261102"></a>
## Tree checkboxes — 2026-11-02

Owner requested a minimal gallery lesson for checkbox propagation, lazy children
and disabled nodes, with clear explanations and a local preview. Added
`tree-checkboxes` / `01-inputs/09-tree/05-checkboxes`: Python and JavaScript twins,
a sample TYTX Bag, a lazy endpoint and a bound checked-path readout. Instructions
live in the companion Markdown and its LLM mirror. The catalogue and feature
coverage link to the lesson; no core behavior was changed.

Verified: Python/JavaScript Source parity, 16 catalogue/feature-navigation checks,
and real Python RPC in Chromium and WebKit: checking a loaded parent does not
fetch lazy descendants; expanding loads checked children; partial states,
disabled on/off states, bound paths and cached reopening behave as described.
Preview: http://127.0.0.1:61530/ (Uvicorn; Remote Edit disabled).
Browser regression: `scripts/verify_tree_checkboxes_browser.mjs`.
No publication was requested for this increment.

Separate core finding: initializing the bound `checkedPaths` to an empty string
resets preexisting `disabled:on`/`disabled:off` attributes. The example leaves the
output binding unset, as the existing Tree contract allows; it does not provide
an application workaround. A review of external checked-path replacement remains
outside this example-only change. Mixed parents containing permanently-on/off
children also need a separate UX review before documenting a bulk-clear action.

The gallery navigation opens the lesson with Example/Explanation/Code. Searching
all directories also surfaced an existing unrelated directory-root error in the
tools search; the requested Tree lesson remains reachable and verified.

<a id="ge-015-tree-locked-checks-fixed-20261102"></a>
## Tree checkbox reset regression resolved — 2026-11-02

Following explicit owner approval, the core now preserves disabled:on/off during
checkedPaths reset. The earlier empty-string limitation is resolved. The sample
TYTX initializes checked to an empty string; Clear checks demonstrates a later
empty binding write without unlocking either disabled node. The Python/JS Source
parity and real Chromium/WebKit RPC checks pass after rebuilding both artifacts.
Instructions and their LLM mirror describe the same behavior. Local only, port
61530; no publication. The separate mixed-parent bulk-toggle UX review is deferred.

<a id="ge-015-tree-checkboxes-recovery-20261103"></a>
## Tree checkbox lesson recovery — 2026-11-03

The owner-requested local lesson and its browser regression were recovered from
the preserved preview into the primary checkout. The two records above retain
their historical verification and old port. Current local preview target:
http://127.0.0.1:61540/pages/01-inputs/09-tree/05-checkboxes.
Qualified with primary core: three Python checks pass; the 138-case JavaScript
run had two failures (example naming and the missing coverage row), both corrected
and covered by a three-check targeted passing rerun. In-app browser checks confirm
lazy propagation, mixed parent state and disabled on/off preservation after Clear.
This is a current browser pass, not a fresh Chromium/WebKit matrix or publication.
No Invoice changes.


<a id="ge-015-tool-presentation-recovery-20261103"></a>
## Hosted tool presentation recovered — 2026-11-03

Review of the preserved nested Visual Editor copy found an existing catalogue
contract not honored by current hosted renderers: presentation="tool". Recover
the direct full-panel Source iframe in Python and JavaScript, and retain that
property in the Node catalogue mapper. Ordinary lessons keep their teaching tabs.
No new state, DOM bypass, resource API or page-side workaround is introduced.

Qualification: all 40 gallery JavaScript tests and eight Python gallery-page
tests pass; browser build passes. Local browser verification shows Visual Editor
opening directly in its gallery tab without Example/Explanation/Code chrome,
with its own panels, Source/Data trees and no console error. The standalone docs
export candidate remains unapplied pending file:// qualification. Existing
serverless automatic theme staging supersedes the old blanket theme-copy patch.

Two clean nested consumers (Uploader and Visual examples) were retired after
semantic comparison and verified complete archives. The original Visual Editor
working copy remains preserved, including its 70 untracked authored files. No
public deployment or Invoice changes.


<a id="ge-015-160"></a>
## 160 · Tool documentation export recovered — 2026-11-03

The previously pending export correction is now applied. Tool presentations omit
an extra Inspector wrapper; Visual Editor receives its own standard directory
export with every collection, including Typst. Ordinary examples keep their
shared runtime and smaller collection set. Theme staging remains the standard
serverless implementation; no blanket asset copy or dependency source changes.

The focused regression passes and the complete export builds 133 playgrounds.
The existing browser verifier, started before the visible-browser attempt,
passed on Chromium and WebKit from file://: composition, required title,
property changes, detached-panel identity, scoped Data, no page errors and no
HTTP requests. This is an automated verifier result, not a CUA check. CUA refused
the file protocol; no alternative was attempted to bypass that restriction.

The local serverless installation had separate, older Bag/TYTX/Builder packages,
causing an initial Data Bag identity failure. Its three installation directories
were preserved with a manifest before linking to the primary core installation.
No dependency manifest, package version policy or dependency source was changed.
The earlier incomplete playground output was also preserved before rebuilding.
No publication, deployment or Invoice changes.

Final documentation qualification: Sphinx with warnings treated as errors passes;
check_docs validates 133 lessons, five paired guides, search coverage and all
local links/anchors. The prior site output contained 14 obsolete HTML pages and
was preserved before a clean build. The broader runtime/parity runs were stopped
as outside this export change: they are not passing receipts (the system Python
lacked genro_tytx and the configured endpoint parity run reached its 120-second
timeout). The focused docs-export regression passes independently.


Chart report reuse qualification — 2026-11-04: base/chart_report.py provides
ChartReportPage, composed from shared FrameGrid and two ChartPane instances with
separate configuration Bags and a common dataRpc result. Pages 85-chart-reports
contain the host-backed index and deterministic attributes/values variants.
Fixture years cover successful reload (2024/2025), a changed column catalogue
(2023), empty results (2030), and an unavailable comparison (2022). The page uses
ordinary Data bindings and RPC callbacks; it contains no application DOM, custom
requests or parallel client state. The Python environment injects the invoice
provider and GeoJSON; the examples package does not import that environment.
The local launcher and repeatable Chromium/WebKit qualification instructions are
in gramlot-py-server GP-035. All three pages passed both engines, including
configuration retention and recovery. The fixture unit test covers both row
representations. Local visual acceptance remains pending; no gallery publication.


Chart composition update — 2026-11-05: the report examples now use the shared
chartPane JavaScript Source composition through the thin Python ChartPane entry.
Charts no longer calculate aggregations; SalesCharts still supplies prepared
state totals, distinct-customer ratios and annual changes. The configuration
contains no aggregation option. Browser qualification uses the composed child
views and covers all three routes in Chromium and WebKit. The standard drawer,
measure configuration, filtering, schema changes and reload recovery remain.


<a id="ge-015-20261105"></a>
## Release review — 2026-11-05

This checkpoint supersedes the dated catalogue count above. The common catalogue
contains 132 lessons. All have adjacent Python, JavaScript, JSON and Markdown.
The configured optional catalogues add 14 lessons (Asqueel, cached selection,
selection transport, database access, PageStore, chat and Kajenn). Directory
introductions are not counted as exercises and may keep their navigation title.
The chart-report files still under parallel development are not claimed complete
or added to the released catalogue by this review.

The pass removes duplicate page titles from 140 lesson sources, moves 14 exact
decorative wrappers into the existing content presentation, shortens 33 JSON
titles and updates their Markdown headings. Shared content presentation keeps
Python/JS/serverless styling outside the lesson body. Wrappers carrying Data
paths, semantic markup or actual layout constraints remain. Editors no longer
repeat their page heading above the controls. Tree action instructions remain
in Markdown rather than being repeated in the running example.

No example, option, endpoint, field binding, initial Data file or behavioral
variant was deleted. Tabs, toolbar variants and full-page compositions retain
their small authoring methods and grouped options: their length represents
multiple explicit behaviors, rather than explanatory paragraphs in code. The
nested-border laboratory retains its three-level layout; collapsing it into an
opaque helper would hide the feature it teaches. This is a structural/editorial
review, not a claim that line count alone measures teaching quality.

| Common family | Lessons | Nonempty Python lines per lesson |
| --- | ---: | ---: |
| Fundamentals | 5 | 5–10 |
| Fields and input widgets | 32 | 10–62 |
| Uploader | 3 | 34–89 |
| Data and bindings | 12 | 15–97 |
| Logic, actions and events | 16 | 13–71 |
| RPC and data exchange | 7 | 17–28 |
| Containers and layout | 15 | 15–108 |
| Grid | 12 | 10–48 |
| Editable grids | 1 | 32–32 |
| Menus and toolbars | 14 | 5–102 |
| Editors | 5 | 7–17 |
| Tools | 2 | 18–37 |
| Composition and reuse | 2 | 44–50 |
| Grouplets | 6 | 25–45 |

Checks include metadata/catalogue consistency, feature checklist links, all
common lessons opening in both Chromium and WebKit, the updated checkbox example
(codes/descriptions, readonly and hierarchy), and grid filter regressions.
Browser startup checks do not replace full interaction tests for every variant.
Detailed final verification is recorded in GC-070. No package publication or
public deployment is performed by this pass.


<a id="ge-015-charts-section-20261105"></a>
## Charts learning path — 2026-11-05

Owner approved a dedicated Charts family and declarative frameGrid chart options.
Eight lessons cover bars/live rows, trends, shares, scatter, temporal snapshots,
categorical 3D, numeric 3D and fictional GeoJSON maps. Python/JS, adjacent JSON,
Markdown and TYTX are paired. Most lessons compose frameGrid search/chart options;
only the temporal lesson concentrates on chartPane itself. The overview explains
reactive rows/configuration, engine capabilities, lazy loading, WebGL and the lack
of renderer-owned business aggregation. Vizabi and database geography stay outside
this common path. The previous grid-charts key is retained in the Time subgroup.

Verification: all eight lessons render in Chromium and WebKit over HTTP and file://
(32 route/browser/profile checks). Both profiles check typed value edits, reactive
chart updates, retained configuration and grid filters without deleting Data rows.
Source parity for all eight lessons passes; the feature checklist agrees with its
navigation. Gallery route tests and the strict Sphinx build pass (140 lessons).
Local preview: http://127.0.0.1:61535/. No publication. Owner visual acceptance pending.


### Lesson view preference and compact fields — 2026-11-05

Implemented the owner-approved default-enabled Keep view between examples option
using per-lesson selectedPage Data bindings and the existing settings persistence.
Disabled mode retains independent choices; re-enabling carries the currently
displayed view. Existing iframe instances and edited values remain intact.
Common preview styles cap ordinary fields at 28rem without capping grids/editors.
Verification: 41 gallery regressions, 8 Python gallery tests, final re-enable
regression, and Chromium/WebKit browser checks pass. A 320px viewport has no
horizontal overflow; the grid probe retains 1008px width. Preview is on port
61535; public deployment unchanged.


### Optional single preview — 2026-11-05

Single-page mode is the default as of 2026-11-30. It reuses the existing lesson shell
constructor, iframe and teaching tab container while keeping IndexPage navigation.
Mode changes close prior panels and reopen the current choice; example state is
discarded on navigation in single-page mode as explicitly approved by the owner.
Late lesson responses are cancelled through the Source request API. The guide
uses the existing frame-ready signal after loading. Regression checks cover
mode toggling, iframe/tab identity, lazy teaching content and delayed responses;
Python gallery (8) and guide (5) checks pass. Chromium/WebKit browser checks
cover navigation, discarded drafts, reload persistence and return to multipage.
Preview port 61535; no publication.

Final browser run also covers the guided Drawers lesson in both Chromium and
WebKit and passes. One earlier WebKit run emitted a transient “Load failed”
during navigation while functional assertions passed; diagnostics observed
cancelled requests from retiring frames. The unchanged repeat and the final
guide-inclusive run passed without page errors. Keep this observation when
reviewing cancellation behavior; no error suppression was introduced.

### Minimal field declarations — 2026-11-05

Owner: “default al posto dei dataSetter e lbl al posto di aria_label … fallo per tutti gli esempi”.
Reviewed common Python/JS lessons and database/chart base pages. Bound field
initial values now use defaults where they previously used dedicated setters;
visible field labels use the shared labelbox. Dataset/controller initialization,
the explicit setter lesson, and ARIA for landmarks/images/icon actions remain.
Fundamentals and affected menu/tray Markdown explain the shorter declarations.
Browser verification: Chromium and WebKit passed initial values, accessible
labels and live text/opacity bindings. Broader database tests expose an unrelated
catalogue key inconsistency: `asqueel-checkbox-customers` fails the existing
`base-asqueel-NN` key validation (2 failures; chart/basic database checks pass).

Final checks: 141/141 common Python/JavaScript Source parity tests passed; catalogue check and Python syntax validation passed. Five affected menu/tray pages also passed accessible-label checks in Chromium and WebKit. No publication.

### Live examples import — 2026-11-05

Owner requested importing the charts chat audio and psutil examples into a gallery folder for subsequent review. Copied the development examples and connected Python collector/launcher from docs-code-style without modifying originals. The optional system-monitor catalogue now groups System monitor and Microphone analysis under Live examples, each with Explanation and Python Code. Common examples remain included. Seven collector tests and Chromium live WebSocket sampling plus simulated microphone Play/Stop passed. This is a local integration, not final teaching review or public publication. Preview uses the optional localhost-only system-monitor gallery launcher on port 61535.


### Relative Data paths audit — 2026-11-05

Audio now uses an `audio` root context and child `.waveform`/`.spectrum` contexts.
Its reusable chart and numeric-choice helpers use fixed relative paths; no binding
path names are constructed. Human and compact lessons explain the arrangement.

Reviewed dynamic path declarations across 234 authored Python modules and searched
JavaScript counterparts (excluding generated assets). Main gallery hits mostly
iterate real fields (forms, colors, transforms), create instance contexts
(Grouplets), or teach variable datapaths; those are not context concatenation.
Fundamentals deliberately introduces root Data paths.

Remaining explicit-context review candidates: system_analysis chart/table helpers
construct metrics/options paths; chart_report and sales_insights use separate
shared row stores and chart configuration paths; visual_editor_chat uses the
editor's explicit anchor contract. These are not silently rewritten: the monitor
receives PageStore metric snapshots, reports share rows across independent charts,
and editor paths are owned by its API. Their boundary contracts need to be retained
when simplifying helpers. Invoice is unchanged. This audit does not claim that
every example's absolute paths have been eliminated.

Authoring rule: contextualize the Source container with datapath, then use fixed
relative paths in the reusable helper. Never reconstruct a block's context in
each binding. Explain intentional shared/server-owned absolute paths.

<a id="ge-015-170"></a>

## 170 · Native component use in Base, Advanced and Chart, 2026-11-29

The reference rule is GC-095 §170 in the Gramlot core manual. The inventory
covers the catalogues reachable in the local 0.4 preview. All three servers
listed the same 144 Base and 16 Chart lessons. Advanced listed ten on Python
and five on JavaScript and Rust. The navigation-only Features item is reviewed
below. A key is counted once per gallery, regardless of the number of source
languages. The focus trial is a separate review page.

| Area | Evidence | Review decision |
| --- | --- | --- |
| Workspace | `gallery/workspace.py` and `workspace.js` use a `framePane`, a bar menu and a bound `stackContainer`. Each gallery has a named content pane. | Reuse this composition for switching between workspaces. |
| Preferences | Core `IndexPage.settings` groups labelled controls in a `formlet`. | Use the same component for multi-field review pages. |
| Tree search | The index binds an HTML search input to the tree's native `searchText`. Core `searchBox` owns a grid collection filter. | Keep the tree binding. Review the shared clear button and local focus styling against the text control contract. |
| Features | `gallery/features.py` and `.js` use a native tree and stack. The surrounding split and progress colours are implemented by `.feature-layout` and `.feature-tree` in gallery CSS. | Use the shared semantic success colour for progress. Check the split at narrow widths when moving it to a native layout. |
| Code | Native language tabs and CodeMirror coexist with a separate Highlight.js listing that constructs line spans in `gallery/browser/code-highlight.js`. | Check language modes, line numbers, copying and scrolling before unifying the read-only viewer. |
| Focus trial | `trials/focus/fields.py` now groups fields using six adaptive formlets. Labelbox associates the 20 HTML field labels with the controls. Bars host the actual command widgets. | Verified in Chromium and WebKit at 1280 and 390 px, including focus and Data across a theme change. |

The [Base inventory](015-base-components.tsv) and [Advanced and Chart inventory](015-specialist-components.tsv)
record findings per lesson. Source review identifies component use and likely
rework. Browser evidence is attributed only to the interactions exercised.

Six Chart lessons place a native frameGrid and chart in two fixed-minimum
columns that overflow a 390 px viewport. Treemap and Sunburst repeat the
branch selector and each renders ten branch grids, nine hidden. Use a shared
hierarchy editor and evaluate the native stack for branch selection. Keep the
shared Data path for charts and their grid. The five grid-to-chart lessons
provide examples of the native composition.

The State and customer lesson already binds two native dbSelect fields.
Group them with a formlet. The two PageStore lessons with manually paired
number fields need the same treatment while preserving their server bindings.
Remove local focus styles from the chat examples after checking the same
keyboard interactions against the common theme.

Base has twenty confirmed defects. Another 27 lessons need a decision after
review of their layout, initial Data or theme handling. Of the other lessons,
87 use a native component for their central feature, six teach HTML or SVG,
two teach browser behaviour and one teaches dataSetter. Drawers is a separate
scope decision. Its handle publishes a change event. The component writes
back the size, while a controller is needed to mirror open state into Data.
A Base lesson that only teaches hiding a pane and retaining its field values
can omit that mirror.

Across Advanced and Chart the inventory records 14 lessons for rework, six
reference compositions and six partial or pending verdicts. On Base, the
dialog and floating editor are priority cases. Their client Logic copies
draft fields and validates the title. Compare them with the formState lesson
and the native field validators. The gallery's Logic excerpt also drops the
copyFields helper that these editors call.

<a id="ge-015-175"></a>

## 175 · Corrections to the 34 lessons and Drawers, 2026-11-29

The last column of the two inventories records the correction for every
flagged lesson. The earlier findings remain the review baseline. This pass
covers 20 Base lessons, five Advanced lessons and nine Chart lessons, plus
Drawers as the Base reference.

In Drawers, the five panes share a workspace Data context. Four native handles
control the layout. The guide can request a layout through the declared drawer
bindings. The lesson has no handle controllers. Chromium and WebKit exercised
all four handles on the Python, Node and Rust galleries, including a note
edited while Output was closed, a retained field after switching tabs, the
active Code language and all eight guide steps.

The two editors use formState to validate, accept and restore drafts. Browser
checks covered save, cancellation, whitespace-only titles and Escape on all
three hosts. The nine Chart lessons were checked at 390 and 1100 px on every
host, including a grid edit retained after reflow. The native selectors and
two PageStore lessons were exercised on all three hosts against the real
database or page socket. Echo and AI have Python and Rust pages. The Node
catalogue does not mount a JavaScript Page for either chat. Tests of the
configured AI interface used local providers with no external model calls.

The Code viewer includes the shared client Logic when Rust is opened as a
comparison language. A file-content check covered 36 combinations for the two
editors, Treemap and Sunburst across the three hosts and three language tabs.
Each version showed its own helpers exactly once. The fourteen revised Base
field and command lessons also passed 42 mobile checks at 390 px across the
three servers.

The complete examples suites ran locally. Python passed 166 tests. The Node
suite passed 440 of 442. The setter policy check still flags the microphone
lesson (system-monitor-02). The Source parity check still finds a Python and
JavaScript difference in visual_source. Both lessons are outside the 34.
The gallery documentation build checked 144 lessons and all local links.


<a id="ge-015-180"></a>

## 180 · Hosted gallery navigation and Settings, 2026-12-14

The owner confirmed one toolbar with a collapsible tree (“Sì, una barra e albero richiudibile”) and a closed drawer on phones (“Sì, chiuso sui telefoni”). The site root uses MultiFramePage. Each gallery uses the native IndexPage drawer without a second toolbar or a gallery title above its content. Gallery tabs start hidden. The lesson views remain available.

Run `node scripts/verify_gallery_multiframe_browser.mjs SITE_ROOT SCREENSHOT_DIRECTORY` with Playwright, Chromium and WebKit installed. The test visits Base, switches gallery tabs on and off, checks General, Styling and Widgets, opens a short lesson through the filtered tree and selects its three views. It checks overflow across the frame boundaries at 1280 × 844 and 390 × 844. WebKit on macOS needs a simulated phone screen as well as a mobile viewport.

Both browsers passed in Light and Dark against the local FastAPI preview. The preview combined the Ant palette generation with the shared frame settings and their matching Base stylesheet. Omitting the section heading rules from that stylesheet placed labels in the value column and caused horizontal scrolling in Styling. Keep those rules in Gramlot. The gallery has no local stylesheet for the dialog. The test covers generated palettes, not the separate Theme Designer database. Visual acceptance is pending.
