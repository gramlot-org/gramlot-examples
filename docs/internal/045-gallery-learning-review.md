# What a newcomer can learn from the Gramlot galleries

**GE-045 · Teaching review · November 30, 2026**

## 005 · Can I learn Gramlot by building something?

Imagine a colleague who needs a customer directory. They know how to program but have never seen a Gramlot page. If their first task is “find a textbox”, the catalogue helps them choose a control. It still leaves a harder question unanswered: when they type a name, where does that name live, and how does another part of the page get it? That question is the starting point of the Tutorial.

Suppose the field contains **Ada** and a greeting reads **Hello, Ada!**. Type **Lin**. Only one application value changes: the name. The text field writes to it and the greeting reads it. The instructions for constructing the field and greeting are called **Source**; the values those instructions refer to are called **Data**. When the learner can explain why the page needs neither a second name nor a callback to copy it, they have learned a technique they can use on their own application.

The same distinction gives the other three galleries a purpose. Open **Base** when you already know what you want to build and need to choose a component. Open **Chart** when you know your data and need to choose how to represent it. Open **Advanced** when a record, request or message must cross the boundary between the browser and a service. Only the Tutorial assumes that the previous lesson has been read. All four tutorial pages also work independently.

## 010 · Four steps, four different decisions

| Customer's request | What to try | What the result explains |
| --- | --- | --- |
| “Show me the name as I type it.” | Replace Ada with Lin. Inspect the value that both the input and greeting use. | Data contains Lin. The greeting adds its own wording. If the name changes tomorrow, there is still only one value to update. |
| “Ship to Rome, but send invoices to Milan.” | Enter both addresses, then change only the shipping city to Turin. | The method that builds an address can be identical in both places. Its container chooses which address the fields read. Adding a postal-code field to that method gives each address its own postal code. |
| “Let me hide the summary while I type.” | Copy shipping to billing using the toolbar. Close Summary, edit the shipping city, and reopen it with the handle. | The shipping summary follows each edit. Billing retains the value copied earlier. A one-time command and a live binding answer different requirements. |
| “Let me choose whose details to inspect.” | Select Ada and then Lin. Compare the shipping city in the grid with the billing city in the detail form. | A grid displays chosen columns from a collection. A detail form can read another field of the selected row. It does not need one form per customer. |

**What completion means.** Give the learner a change they have not just watched: add a fourth customer to the initial collection, select that customer, and explain why the form still works. Then ask where they would add a second independent address editor. A correct prediction plus a working edit is better evidence of understanding than visiting every page. The tutorial covers a local directory; saving a changed record and handling a rejected save are later tasks.

## 015 · How to use the references

**Base.** Start from a decision. For “which button should I use?”, run a normal action twice, switch a toggle, then select a dropdown command. One executes work, one represents state, and one offers a choice of operations. Comparing those behaviors on one page is worth more than three almost-identical introductions. The same principle applies to a checkbox and a switch. A complex widget still deserves more than a screenshot: for a grid, learn the difference between the row you can see, its identity, and the data published when you select it.

**Chart.** Start with a question about a dataset. “What share of the budget goes to each region?” suits a pie or donut; “do larger orders take longer to deliver?” calls for paired observations in a scatter plot. A boxplot needs a five-number summary, and there is no benefit in teaching its options before that input requirement is understood. A useful chart page lets the reader change a relevant value and see what becomes larger, moves, disappears or fails validation.

**Advanced.** Distinguish choosing an ID from reading a record and reading a collection. If an operator selects a customer and then cancels the confirmation, the previously displayed record should remain. In Asqueel, the **model tree** answers “Which paths can I query?” and the **data tree** answers “Which invoices belong to this particular customer?”. Both are trees; trying them with those two questions makes the difference apparent. PageStore belongs later, when the application must keep more than one participant in sync.

## 020 · Editorial decisions and remaining weaknesses

| Finding | Consequence for a learner | Editorial decision |
| --- | --- | --- |
| Some variants change only the presentation of the same stored value. | The learner repeats setup without gaining a new model of the application. | Compare the variants on one page. Keep an exercise only if its result changes a design decision. |
| An application screen can demonstrate dozens of options at once. | A beginner can reproduce the appearance without understanding what owns the data. | Introduce one meaningful change per tutorial step. Keep the complete toolbars, grid filters and editing options in the references. |
| A short lesson can still be too compressed. “Use a Bag” or “publish the selection” presupposes the very idea the learner is trying to acquire. | The reader cannot predict what a second widget will show after one click. | Name the starting state, the user's action and the value visible afterwards. Drawers is a good model: a value can change while its view is hidden. |
| Some Base pages still need a service, including RPC and remote fragments. | Opening one can blur the difference between a local edit and a network request. | Treat those as reference entries with service prerequisites pending relocation. Compare the local estimate with the explicitly requested server quote before introducing messaging. |
| Several reference lessons teach specialized behavior: editable drafts, remote validation, keyboard access or user permissions. | Combining them solely to reduce the page count can hide important contracts. | Consolidate shared decisions; retain a separate lesson when the prerequisite, failure mode or result is different. |

**Evidence and limits.** The inventory below follows the configured local catalogues and links to the actual page declarations. The editorial judgments compare the task, example and explanation. They do not measure learning time. To evaluate the tutorial with a first-time user, observe the two transfer tasks above and record where the person first needs help.

## 025 · Lesson-by-lesson reading notes

Use each section independently. The middle column gives an experiment in the lesson; the last column states what the reader should be able to explain or build afterwards.

**Coverage:** 4 Tutorial, 133 Base, 16 Chart, 15 Advanced.


## Tutorial

### Build a customer directory

Work from top to bottom. Each page is a small complete application that you can run independently.

| Lesson | Try this and observe the result | What you can now decide or explain |
| --- | --- | --- |
| [Make a name update a greeting](../../src/gramlot_examples/tutorial_gallery/pages/01-customer-directory/01-customer_name.py) | Replace Ada with Alex and read the greeting. Look for the name field in Code. | Explain why the stored value is Alex and the screen can still display Hello, Alex! |
| [Reuse an address form](../../src/gramlot_examples/tutorial_gallery/pages/01-customer-directory/02-addresses.py) | Enter Milan for billing and Rome for shipping. Change shipping to Turin and check both previews. | Reuse one method twice by giving each call a different address branch. |
| [Keep a summary within reach](../../src/gramlot_examples/tutorial_gallery/pages/01-customer-directory/03-customer_drawer.py) | Copy Rome from shipping to billing. Close Summary, change shipping to Turin, then reopen Summary. | Explain why Ship to now shows Turin while Bill to still shows Rome until the next copy command. |
| [Browse the customer directory](../../src/gramlot_examples/tutorial_gallery/pages/01-customer-directory/04-customer_list.py) | Select Ada and then Lin. Read the billing city in the detail form each time. | Add a fourth customer in the Data and explain why the existing grid and form can display it. |

## Base

### HTML and SVG basics

Use this family when you need to understand what a Source declaration creates. Compare adding a new child to Source with changing a value that existing elements display.

| Lesson | Try this and observe the result | What you can now decide or explain |
| --- | --- | --- |
| [Hello, Gramlot!](../../src/gramlot_examples/pages/00-html_svg/01-html_basics/01-hello_world.py) | Compare the two element calls with the heading and paragraph. In your own copy, add a second paragraph and reload: one extra call creates one extra element. | Create a heading and paragraph from two Source calls. |
| [Data and bindings](../../src/gramlot_examples/pages/00-html_svg/01-html_basics/02-data_bindings.py) | Type in the text input: the paragraph changes immediately. Hover over the paragraph to see the same text as a tooltip. Move the slider: the paragraph fades without changing its text. The message uses 48 px text so the opacity change is easy to see. | Bind text and opacity to Data and predict which views change. |
| [Children and styles](../../src/gramlot_examples/pages/00-html_svg/01-html_basics/03-lists.py) | Find HTML, SVG and Data under Learning topics. In Code, identify which declaration creates the list and which one runs once per topic. | Build nested elements by calling methods on their parent. |
| [HTML and SVG](../../src/gramlot_examples/pages/00-html_svg/03-svg/01-svg_shapes.py) | Compare the red circle with the navy rectangle. In Code, identify which attributes move the circle and which change its radius. | Place an SVG drawing in the same Source tree as HTML. |

### Fields and input widgets

Start with the value your application needs to accept: one boolean, a choice code, free text, a date or a number. Try giving a field an invalid or incomplete value and distinguish its editable draft from the value other widgets receive.

| Lesson | Try this and observe the result | What you can now decide or explain |
| --- | --- | --- |
| [HTML and components](../../src/gramlot_examples/pages/01-inputs/01-text/01-textbox.py) | edit any of the three names. They share `customer` in the Data Bag. Use either **Clear name** button: both declarations update that same value. | Choose a native field and bind it to the same name as an HTML input. |
| [Boolean fields: checkbox or switch](../../src/gramlot_examples/pages/01-inputs/02-checks_and_switches/01-checkbox.py) | Tick Newsletter, then press Space on the switch. Try again after setting Read only and Disabled. | Choose a checkbox for an option in a form or a switch for an immediate setting. Both can write the same boolean. |
| [Single choice: one code or individual flags](../../src/gramlot_examples/pages/01-inputs/03-selection/01-radio_button_text.py) | Select Express in the group, then choose another option among the individual radios. Compare the stored delivery code with the boolean flags. | Choose one stored code for a single business choice, or individual flags when the data model requires them. |
| [Multiline text fields](../../src/gramlot_examples/pages/01-inputs/01-text/02-text_box_area.py) | Edit either note. Both multiline fields share the same text; Options lets you compare live editing with updates after leaving the field. | Choose when an edited multiline note reaches shared Data. |
| [Password fields](../../src/gramlot_examples/pages/01-inputs/01-text/03-passwordbox.py) | Enter a made-up password in one field. The other follows while both mask the text; this is a binding example, not a sign-in form. | Bind masked inputs and observe when their shared text changes. |
| [Choose and bind a color](../../src/gramlot_examples/pages/01-inputs/04-colorpicker.py) | Choose a color and compare both pickers with the swatch. All three read the same color value. | Drive two pickers and a swatch from one color. |
| [Sliders](../../src/gramlot_examples/pages/01-inputs/05-numbers_and_sliders/01-horizontal_slider.py) | Adjust one level horizontally or vertically. Compare stepped, live and committed changes, track thickness and thumb values. | Choose orientation, step and update timing for a numeric range. |
| [Number fields](../../src/gramlot_examples/pages/01-inputs/05-numbers_and_sliders/03-number_textbox.py) | Enter a decimal, then try invalid text and leave the field. Compare the editable draft with the accepted numeric value and its formatted copy. | Distinguish a typed draft from an accepted decimal. |
| [Date fields](../../src/gramlot_examples/pages/01-inputs/06-dates_and_times/01-date_textbox.py) | Type domani and leave the field. Compare the long and short Italian date formats: they represent the same civil date. | Display the same civil date in two formats. |
| [Time fields](../../src/gramlot_examples/pages/01-inputs/06-dates_and_times/02-time_textbox.py) | Change hours and minutes, then leave the field. Compare the second view; the stored value is a civil time, not a timestamp. | Edit a civil time and observe it in a second view. |
| [Search a list and select a value](../../src/gramlot_examples/pages/01-inputs/03-selection/03-filtering_select.py) | Search for a delivery caption and select it. The second field follows; the readout contains its code rather than the displayed caption. | Search by caption while storing the selected code. |
| [Load choices with a browser callback](../../src/gramlot_examples/pages/01-inputs/03-selection/04-callback_select.py) | Search for Sample 02 and choose a result. The browser callback reads a local Bag; the selected code appears in both fields without a server call. | Supply a choice list from a local Bag on demand. |
| [Combine free text and suggestions](../../src/gramlot_examples/pages/01-inputs/03-selection/05-combo_box.py) | Choose a suggested city, then enter a city outside the list. Both are accepted: suggestions assist free text rather than restricting it. | Accept a typed city even when it is absent from suggestions. |
| [checkBoxText](../../src/gramlot_examples/pages/01-inputs/02-checks_and_switches/02-checkbox_text.py) | Check two entries. Compare their displayed descriptions with the stored codes, then uncheck one and inspect the remaining value. | Represent multiple checked choices with stored codes. |
| [Inline and popup calendars](../../src/gramlot_examples/pages/01-inputs/06-dates_and_times/03-date_calendar.py) | Choose a day in the inline calendar, then open the popup calendar. Both calendars and the text field follow the same date. | Use an inline calendar and a popup on the same date. |
| [Required values and length](../../src/gramlot_examples/pages/01-inputs/07-forms_and_validation/01-validation.py) | Enter a one-character name and leave the field. The invalid draft stays visible while the accepted value below remains unchanged; correct it to two or more characters. | Observe an invalid draft while preserving the last accepted value. |
| [Arrange fields with formlet](../../src/gramlot_examples/pages/01-inputs/07-forms_and_validation/02-formlet.py) | Switch between one and two columns. The same fields move without losing their values; the note keeps its own label-position override. | Arrange related fields in columns and change layout without losing their values. |
| [Buttons](../../src/gramlot_examples/pages/01-inputs/08-buttons/01-button.py) | Run a command, share a toggle state and choose a default from a split button. | Choose between an action, a toggle and a split command; compare timing and confirmation. |
| [Validation rules](../../src/gramlot_examples/pages/01-inputs/07-forms_and_validation/04-validation_engine.py) | Try an empty name, quantity 11 and a malformed email. Compare drafts with Accepted Data, then make the email warning blocking and retry. | Decide which validation failures block acceptance. |
| [Tree](../../src/gramlot_examples/pages/01-inputs/09-tree/01-basics.py) | Browse a Bag, customize its rows and compare selection, checks, drag and row actions. | Browse a Bag and distinguish row selection from actions, checks and drag. |
| [Form state](../../src/gramlot_examples/pages/01-inputs/07-forms_and_validation/05-form_state.py) | Track edits, incomplete drafts and pending checks; accept or restore a local snapshot. | Inspect a form's dirty or pending state and restore a local snapshot. |
| [Hierarchical choices](../../src/gramlot_examples/pages/01-inputs/02-checks_and_switches/03-checkbox_tree.py) | Choose a branch: lazy children inherit its check, while disabled nodes keep their state. | Predict how checks propagate to lazy children and disabled nodes. |
| [Rotary knob and slider](../../src/gramlot_examples/pages/01-inputs/05-numbers_and_sliders/04-rotary_knob.py) | Set a precise level with either control and compare the slider styles. | Use a dial and a slider to set the same stepped value. |
| [Adjustable star rating](../../src/gramlot_examples/pages/01-inputs/05-numbers_and_sliders/05-star_rating.py) | Rate an item and change the number of stars while keeping the vote in range. | Set a rating and change its scale while keeping the vote in range. |

### Uploader

Picking a file, uploading it and associating it with a saved record are three different moments. Follow a single file through the queue and check which metadata belongs to it.

| Lesson | Try this and observe the result | What you can now decide or explain |
| --- | --- | --- |
| [Upload queue and metadata](../../src/gramlot_examples/pages/01-uploader/02-upload_queue.py) | Queue two files. Give them different titles, switch back to the first filename and check its title before uploading. | Queue several files and edit metadata before transfer. |
| [Attachments](../../src/gramlot_examples/pages/01-uploader/03-attachment_manager.py) | Choose two small files before saving the record. Save it, open a preview, then remove one attachment and check the remaining list. | Separate pending attachments from saved files and preview them. |
| [Editable images](../../src/gramlot_examples/pages/01-uploader/04-editable_image.py) | Crop an image locally or send it through an application upload operation. | Distinguish local image cropping from sending the result to an application. |

### Data and bindings

Find where the value lives before picking a pointer. Change one value and predict which controls will update. Reuse the declaration under a different datapath to test whether the block is genuinely independent.

| Lesson | Try this and observe the result | What you can now decide or explain |
| --- | --- | --- |
| [Load and replay Data](../../src/gramlot_examples/pages/02-binding/01-paths_and_updates/foo.py) | Edit the initialized customer, then use Play to fill the separate draft. Clear interrupts playback; editing the draft leaves the original customer untouched. | Replay initial data into a separate editable draft. |
| [Binding paths](../../src/gramlot_examples/pages/02-binding/01-paths_and_updates/01-pointers.py) | Compare the same value through an absolute path, a relative path and an anchor. Edit a field and watch only the views bound to that path change. | Resolve relative bindings against a container and compare them with root and anchored paths. |
| [Switch records](../../src/gramlot_examples/pages/02-binding/01-paths_and_updates/02-variable_datapath.py) | Choose Ada, edit her name, then select Alan and come back. One card follows the selected datapath; each record keeps its own values. | Switch a card's record context while retaining independent values. |
| [Defaults and setters](../../src/gramlot_examples/pages/02-binding/01-paths_and_updates/03-setters_and_defaults.py) | Compare the initialized values below. Defaults fill missing values; dataSetter writes explicitly and is then removed from Source. This lesson demonstrates that distinction deliberately. | Distinguish initialization of missing values from a deliberate write. |
| [Edit shared Data with native fields](../../src/gramlot_examples/pages/02-binding/02-editing/01-native_editing.py) | Edit a field, then leave it. Compare the accepted Data below; enable live editing to see updates while typing. | Choose between live field updates and updates on leaving the field. |
| [Booleans and single choices](../../src/gramlot_examples/pages/02-binding/02-editing/02-checkbox_radio.py) | Toggle the checkbox, then choose a radio option. The readout shows the boolean and the selected code stored in Data. | Compare boolean and single-choice bindings. |
| [Styles and visibility](../../src/gramlot_examples/pages/02-binding/03-presentation/01-style_and_visibility.py) | Change the color and dimensions, then toggle visibility. Notice that an invisible box still reserves its place in the layout. | Bind style and visibility to changing data. |
| [Update SVG from Data](../../src/gramlot_examples/pages/02-binding/03-presentation/02-bound_svg.py) | Move the controls and watch the drawing change. SVG attributes use the same Data bindings as text and form fields. | Update a drawing from Data. |
| [Defer structural updates with freeze](../../src/gramlot_examples/pages/02-binding/01-paths_and_updates/04-freeze.py) | Freeze the branch, increment the count and remove an item. The count updates immediately; item removal appears only after Thaw. | Predict why a changed count appears immediately but a removed item disappears only after Thaw. |
| [Bound forms](../../src/gramlot_examples/pages/02-binding/02-editing/03-forms.py) | Edit a field and compare its Data value. Text updates on change; Intensity updates while dragging. Password and unbound controls are absent from the summary. | Connect several form fields to the same record. |
| [Bind SVG geometry and color](../../src/gramlot_examples/pages/02-binding/03-presentation/03-svg_shapes.py) | Move the geometry controls and change the color. The same six SVG shapes update through bound attributes without rebuilding the scene. | Drive SVG geometry and color through bindings. |
| [A complete page driven by Data](../../src/gramlot_examples/pages/02-binding/04-complete_page.py) | Edit the page's bound controls and follow the repeated values in the complete page. Compare this live version with the earlier static page. | Trace one Data change through a complete page. |

### Logic, actions and events

Ask what starts the work. A calculated total follows its inputs; a user command happens on demand. Event and message examples only become useful after this distinction is clear.

| Lesson | Try this and observe the result | What you can now decide or explain |
| --- | --- | --- |
| [Calculate a value with dataFormula](../../src/gramlot_examples/pages/03-controllers/01-logic/01-formula.py) | Change quantity or price, then change only VAT. Watch which edit recalculates Gross. | Distinguish a reactive input from a value sampled on the next calculation. |
| [Data controllers](../../src/gramlot_examples/pages/03-controllers/01-logic/02-controller.py) | Change the name, send a request and try the delayed input. Each section shows a different reason for a controller to run; the counters make those triggers visible. | Run a controller when its inputs change. |
| [Organize behavior in a Logic class](../../src/gramlot_examples/pages/03-controllers/01-logic/03-named_logic.py) | Change the price and compare the discounted result and change counter. The page declares the fields; two named Logic methods provide the behavior. | Give reusable page behavior a named method. |
| [Use short inline expressions](../../src/gramlot_examples/pages/03-controllers/01-logic/04-inline_expressions.py) | Edit the name and score. Short expressions update the greeting and pass/fail message directly from the other attributes of their node. | Express a small local transformation inline. |
| [Call methods on a Source node](../../src/gramlot_examples/pages/03-controllers/01-logic/05-node_methods.py) | Try SET, PUT and FIRE and compare the value with the notification counter. GET reads the stored value, including a silent PUT. | Invoke behavior on the relevant Source node. |
| [Run a controller from a button](../../src/gramlot_examples/pages/03-controllers/02-actions/01-button_controller.py) | Press the first button normally, then with Shift or Alt. Its nested controller receives the click count and modifiers; the other buttons fire Data paths. | Trigger a controller deliberately with a button. |
| [Handle browser and component events](../../src/gramlot_examples/pages/03-controllers/03-events/01-events.py) | Click a chip, type in the field and move over the pointer area. The visible readouts show which event reached each declaring Source node. | Distinguish a browser event from a component event. |
| [Connected page](../../src/gramlot_examples/pages/03-controllers/04-complete_examples/01-end_to_end.py) | Change quantity and options, then request a quote. The local total follows edits immediately; the last server quote stays visible until the next successful request. | Compare an immediately recalculated local total with the last quote explicitly requested from the server. |
| [Start and dispose page behavior](../../src/gramlot_examples/pages/03-controllers/03-events/02-lifecycle.py) | Compare the startup trace, freeze the branch and remove it. Observe which updates wait for thaw and which cleanup runs on removal. | Attach and dispose behavior with the page lifecycle. |
| [Project attributes and preview HTML](../../src/gramlot_examples/pages/03-controllers/03-events/03-attribute_projection.py) | Edit the bound value and compare its text, attributes and HTML preview. The preview is sandboxed and does not execute scripts. | Project attributes and inspect their rendered effect. |
| [Publish and subscribe to messages](../../src/gramlot_examples/pages/03-controllers/03-events/04-publish_subscribe.py) | Run the direct controller, then Publish. Both reach the same summary; the independent receivers show where each message was delivered. | Publish a message and observe a subscriber. |
| [Exchange messages between frames](../../src/gramlot_examples/pages/03-controllers/03-events/05-frame_messages.py) | Send a message to the child, then reply from it. Compare the two logs to see which frame received each message. | Route messages between frames. |
| [Confirm and target actions](../../src/gramlot_examples/pages/03-controllers/02-actions/02-actions_ask_references.py) | Run an action directly, then with confirmation. Cancel a question to leave the result unchanged; the reference examples pass an existing Source or DOM object. | Confirm an action and direct it to its target. |
| [Delayed actions](../../src/gramlot_examples/pages/03-controllers/02-actions/03-plain_and_delayed_buttons.py) | Click a delayed button several times quickly, then wait. Compare its single grouped execution with the immediate action and native form reset. | Delay a command and observe when it runs. |
| [Binding expressions](../../src/gramlot_examples/pages/03-controllers/01-logic/06-pointer_transforms.py) | Change the number and compare its CSS width and formatted text. The presentation changes; the stored number keeps its type. | Compute a bound value from an expression. |
| [Calculate a room estimate](../../src/gramlot_examples/pages/03-controllers/04-complete_examples/02-room_estimate.py) | Change room, guests and nights. Follow the rate, subtotal, discount, total and deposit; Prepare summary captures a snapshot when clicked. | Combine inputs and derived values into a room estimate. |

### RPC and data exchange

Read each example with two questions: what crosses the boundary and when does it cross? A returned value, a downloaded file and a returned piece of interface serve different purposes.

| Lesson | Try this and observe the result | What you can now decide or explain |
| --- | --- | --- |
| [Export and restore typed Data](../../src/gramlot_examples/pages/04-rpc/03-data_exchange.py) | Edit the sample record, save it as TYTX, change a value and load the saved file. The typed values and nested Bag are restored together. | Round-trip typed Data through an export. |
| [Define and call a server endpoint](../../src/gramlot_examples/pages/04-rpc/01-server_calls/01-endpoint.py) | The page sends price and VAT rate once at startup. The server returns the gross amount, which appears below through a Data binding. | Declare an endpoint and consume its response. |
| [Call the server when a value changes](../../src/gramlot_examples/pages/04-rpc/01-server_calls/02-call_on_change.py) | Change the quantity several times quickly. A request starts after you pause typing; compare the status and returned quote. | Trigger RPC from a changed value. |
| [Call the server from a button](../../src/gramlot_examples/pages/04-rpc/01-server_calls/03-call_on_click.py) | Reserve the unavailable item, then try the protected action. The error messages distinguish an application error from missing authentication. | Issue RPC only when the user presses a command. |
| [Load a remote Source fragment](../../src/gramlot_examples/pages/04-rpc/02-remote_data/01-remote.py) | Choose Lamp, Desk or Chair. The server builds the selected detail fragment; the page replaces only that section. | Mount a fragment of Source returned by the server. |
| [Cache remote fragments](../../src/gramlot_examples/pages/04-rpc/02-remote_data/02-cached_remote.py) | Switch from Lamp to Spotlight, then to Chair. The first two share a category, so the mounted-fragment counter stays unchanged until Chair. | Reuse a fetched fragment under a cache policy. |
| [Fetch Data with dataRemote](../../src/gramlot_examples/pages/04-rpc/02-remote_data/03-data_remote.py) | Compare the live menu with Read current value. Changing the table updates the bound view; the explicit snapshot stays unchanged until you read again. | Distinguish a live remote value from an explicit snapshot. |

### Containers and layout

Pick a container by what should happen to the user’s work. Closing a drawer should hide the view, a modal dialog blocks the background, and a floating window leaves the background usable.

| Lesson | Try this and observe the result | What you can now decide or explain |
| --- | --- | --- |
| [Border regions and splitters](../../src/gramlot_examples/pages/05-containers/01-border/01-border.py) | Resize Filters and Details while editing the customer. The center takes the remaining space and the summary follows accepted Data. | Allocate edge regions and resize them around a flexible center. |
| [Nested borders and layout designs](../../src/gramlot_examples/pages/05-containers/01-border/02-nested.py) | Resize an outer region, then a region inside the editor. Each borderContainer owns its layout independently. | Nest independently resizable layouts. |
| [Rounded borders and popups](../../src/gramlot_examples/pages/05-containers/01-border/03-rounded.py) | Change the corner radius, then open a date or choice popup. Compare the nested container edges and the controls inside them. | Observe how popups interact with rounded container edges. |
| [Drawers](../../src/gramlot_examples/pages/05-containers/01-border/04-drawer_handles.py) | Choose **Express** in Filters, then close Filters. The delivery line in the center still shows your choice. Reopen Filters to see Express selected. | Hide and reopen a bound panel while preserving its values. |
| [Nested regions playground](../../src/gramlot_examples/pages/05-containers/01-border/05-nested_lab.py) | Move one size control, then drag its corresponding splitter. Both update the same dimension; nested levels keep their own sizes. | Relate a splitter gesture to its bound size at each nesting level. |
| [Border events and controllers](../../src/gramlot_examples/pages/05-containers/01-border/06-border_events.py) | Open or close a drawer and resize a region. Compare the event counters and payloads to see the notifications received by controllers. | Inspect the payload when a region opens or resizes. |
| [Tabs](../../src/gramlot_examples/pages/05-containers/02-tabs.py) | type a one-letter customer name, switch to Notes and return. The invalid draft remains in the same field; the accepted Data value stays unchanged. | Switch or close tabs and predict which draft survives. |
| [Switch pages in a single stack](../../src/gramlot_examples/pages/05-containers/03-stack.py) | Use the slider above the stack to visit a demo, edit it and return later. There is one central stack; a visited page keeps its state. | Switch the visible pane while keeping visited pages alive. |
| [Compare desktop and touch themes](../../src/gramlot_examples/pages/05-containers/03-desktop_and_touch.py) | Compare the theme previews, open a menu and edit a field. Open dialog and floating windows to compare modality while keeping the same controls. | Compare touch and desktop presentation on the same controls. |
| [Dialog: modal editing](../../src/gramlot_examples/pages/05-containers/04-dialog.py) | Open the dialog and try the background counter: it is blocked until you close the dialog. Edit the title, close and reopen: the draft is retained. | Block background interaction during a modal edit. |
| [Floating: keep the page usable](../../src/gramlot_examples/pages/05-containers/05-floating.py) | Open the floating window, then use the background counter. Both remain usable. Edit the title and watch the page update; close and reopen to keep the same draft. | Keep the background usable while editing a floating window. |
| [groupBox: group fields and copy Data](../../src/gramlot_examples/pages/05-containers/06-group_box.py) | Edit the customer, then use the group's copy command. Only that datapath is copied; the note in the other group is excluded. TYTX preserves types. | Copy the Data scoped to one field group. |
| [Tray workspace](../../src/gramlot_examples/pages/05-containers/07-tray.py) | Edit the note and the Owner field. Drag a card by its dark title, then resize it with the lower-right grip. Your edits and active tabs stay in place. | Arrange cards and restore a workspace from saved Data. |
| [Gallery tray](../../src/gramlot_examples/pages/05-containers/08-gallery_tray.py) | Add a text-field example and a slider example. Nothing loads before you press Add. | Host live examples in movable cards while retaining edits. |
| [Move, rotate and zoom a card](../../src/gramlot_examples/pages/05-containers/09-transform_pane.py) | Drag the stage with a mouse, pen or one finger. **X** and **Y** follow the drag, and the card moves with them. | Bind gestures and numeric inputs to the same card transform. |

### Grid

For a first grid, start with Basic grid · Bag values and Selection. The rest answers specific questions: how to filter without changing the underlying collection, track a draft, compute footer totals or keep two independently sorted views.

| Lesson | Try this and observe the result | What you can now decide or explain |
| --- | --- | --- |
| [FrameGrid · complete example](../../src/gramlot_examples/pages/05-grid/06_frame_grid.py) | Click one column header to sort, then Shift-click another. Change the palette in Settings with the grid still open. | Identify which operations the grid owns and which belong to the frame and shared theme. |
| [Search · text, numbers and dates](../../src/gramlot_examples/pages/05-grid/07_search.py) | A focused guide to column search, typed comparisons and clearing. | Search text, numeric and date columns with typed comparisons. |
| [Toolbar tools · export, print and line numbers](../../src/gramlot_examples/pages/05-grid/14_toolbar_tools.py) | Type `lamp` in the search field. Two rows remain. | Enable export, print and row numbering on the grid toolbar. |
| [Selection · none, single and multi](../../src/gramlot_examples/pages/05-grid/15_selection.py) | Choose **Multi** (the default). Click a row, then Ctrl/Cmd+click another to toggle it, and Shift+click to select the range from the first one. Ctrl/Cmd+A selects every visible row. | Read selected row identities for each selection mode. |
| [Editing · drafts and validation](../../src/gramlot_examples/pages/05-grid/13_editing.py) | Edit 1,000 rows with persistent drafts, errors and asynchronous validation. | Distinguish drafts, errors and pending validation during row edits. |
| [Row tools · add, duplicate and delete](../../src/gramlot_examples/pages/05-grid/16_row_tools.py) | Select **Add row**. A row appears at the end with the description `New item` and quantity 1, the values of `addrow_defaults`. Double-click a cell to edit it. | Add defaults, duplicate a selection and delete rows. |
| [Row formulas · totals, VAT and chains](../../src/gramlot_examples/pages/05-grid/17_row_formulas.py) | Change Quantity in a row and leave the cell. Total, VAT amount and Gross follow in that row. | Compute row amounts and chain VAT formulas. |
| [Numbering and running sums](../../src/gramlot_examples/pages/05-grid/18_numbering.py) | Read the **#** column and the **Running** column: the running sum grows row by row and ends at the order total. | Number visible rows and calculate running sums and shares. |
| [Footer totals](../../src/gramlot_examples/pages/05-grid/19_footer_totals.py) | Read the footer: the total quantity and the order total, formatted with `footer_format='0.00'`. | Read a column total in both the footer and page Data. |
| [Customer sets](../../src/gramlot_examples/pages/05-grid/10_check_sets.py) | Create independent customer sets, then intersect John and Fred in AND with grid search. | Intersect customer sets and a search. |
| [Column filters](../../src/gramlot_examples/pages/05-grid/11_column_filters.py) | Combine distinct values, date ranges and periods with search and customer sets. | Combine distinct-value or date filters with an existing selection. |
| [Primary supplier](../../src/gramlot_examples/pages/05-grid/12_primary_supplier.py) | Choose a supplier and note Selected ID. Search until that row disappears; clear the search and check which radio is still selected. | Keep one supplier ID selected while filtering rows. |
| [Two grids, independent views](../../src/gramlot_examples/pages/05-grid/05_shared_store.py) | Search, sort or drag rows in one grid. The other keeps its own filter and order. | Give two views separate sort and filter state over shared records. |
| [Scroll · 1,000 resident rows](../../src/gramlot_examples/pages/05-grid/08_virtual_scroll.py) | A small viewport over 1,000 fully loaded records, with variable heights and local search. | Search all resident rows through a small viewport. |
| [Floating grid · resize and scroll](../../src/gramlot_examples/pages/05-grid/09_floating_scroll.py) | A resizable floating window with 1,000 resident records and variable row heights. | Resize a floating grid while retaining scrollable records. |
| [Basic grid · Bag values](../../src/gramlot_examples/pages/05-grid/01_basic.py) | Compare each visible row with the sample Data. This is the smallest grid: storepath, rowMode and a declared struct. | Build a three-column grid from rows stored as Bags. |
| [Rows as attributes](../../src/gramlot_examples/pages/05-grid/02_attributes.py) | Inspect Data: the row value is empty and its fields are attributes. Zero and false remain visible. | Read typed cells from row attributes. |
| [Column groups and row heights](../../src/gramlot_examples/pages/05-grid/03_colgroups.py) | Drag a column edge or a row-number edge. Move columns between visual positions: they keep their group membership. | Group columns and size multiline rows. |
| [Multicolumn sort and row drag](../../src/gramlot_examples/pages/05-grid/04_ordering.py) | Click Category, then Shift-click Quantity. Compare equal categories. Drag a row to switch to manual order; the sort indicators clear. | Compare multicolumn sorting with manual row order. |

### Charts

These pages teach the connection between a collection and a chart. See what happens when a grid value changes or a filter hides rows. For a choice between chart types, open the Chart gallery.

| Lesson | Try this and observe the result | What you can now decide or explain |
| --- | --- | --- |
| [Bars and live data](../../src/gramlot_examples/pages/05-charts/01-bars.py) | Open **Chart** in the grid toolbar. Open **Chart settings** to choose compatible engines, types and measures. Search in the grid while the floating chart stays open: the chart follows the filtered rows. Clear search to restore them. Close and reopen the chart: your configuration is retained. | Change a value and see the same data in a grid and bar chart. |
| [Lines and areas](../../src/gramlot_examples/pages/05-charts/02-trends.py) | Open **Chart** in the grid toolbar. Open **Chart settings** to choose compatible engines, types and measures. Search in the grid while the floating chart stays open: the chart follows the filtered rows. Clear search to restore them. Close and reopen the chart: your configuration is retained. | Choose a line or area presentation for numeric samples. |
| [Temporal snapshots](../../src/gramlot_examples/pages/05-charts/05-snapshots.py) | Configure a chart from one Data Bag, change rendering engines and animate monthly snapshots. | Animate successive monthly snapshots from a configured Bag. |

### Labels, boxes and icons

Try one change at a time on an existing field. Move its caption, change the surrounding surface, or give related commands the same icon. Reusing the presentation keeps the underlying data contract intact.

| Lesson | Try this and observe the result | What you can now decide or explain |
| --- | --- | --- |
| [Labels](../../src/gramlot_examples/pages/00-presentation/01-labels.py) | Move the captions of two fields together and keep the values you entered. | Place field captions consistently without disturbing their values. |
| [Boxes](../../src/gramlot_examples/pages/00-presentation/02-boxes.py) | Change the width, padding and surface around a summary and see which part moves. | Identify which spacing and surface belong to the field's box. |
| [Icons](../../src/gramlot_examples/pages/00-presentation/03-icons.py) | Choose a shared icon, use it on a heading and a button, and explore the complete toolbar catalogue. | Use a named icon across a heading, a button and a toolbar. |

### Menus and toolbars

Build the smallest useful command bar first. Add a submenu when there are related actions, a slot when the bar must hold an input, and priorities when commands compete for space.

| Lesson | Try this and observe the result | What you can now decide or explain |
| --- | --- | --- |
| [Menus](../../src/gramlot_examples/pages/05-menus/01_presentations.py) | Open document commands by click or context, navigate nested choices and bind checked, hidden and disabled states. | Present commands as popup or context menus and bind their states. |
| [Toolbars and slotbars](../../src/gramlot_examples/pages/05-menus/02_toolbar.py) | Place two toolbars on a frame, keep a search field in a slot and see which submenu collapses first. | Combine commands and input slots; observe which submenu collapses first. |
| [Frame regions and commands](../../src/gramlot_examples/pages/05-menus/06_frame_pane.py) | Five regions, multiple bars, five-field messages and nested frame isolation. | Scope command messages to the appropriate frame. |
| [Resolver menus and nested Bags](../../src/gramlot_examples/pages/05-menus/07_resolver.py) | Direct resolver, nested Bags, lazy submenus, live states, empty results and retry. | Resolve nested or lazy menu content and handle empty results or retries. |
| [Complete document workspace](../../src/gramlot_examples/pages/05-menus/08_workspace.py) | Popup and toolbar together, central content, bindings, remote export, confirmation and delay. | Trace an export command through a complete document workspace. |
| [Window commands](../../src/gramlot_examples/pages/05-menus/09_windows.py) | Modal and nonmodal windows around a retained frame, with movement, resize and collapse. | Compare modal and floating command targets with a retained frame. |
| [Complete dialog editor](../../src/gramlot_examples/pages/05-menus/10_dialog_editor.py) | A modal framePane with a top toolbar, editable draft and bottom Save/Cancel actions. | Keep edits in a draft until Save or Cancel in a modal frame. |
| [Compare theme profiles](../../src/gramlot_examples/pages/05-menus/11_theme_profiles.py) | Enter a draft and switch the theme in Settings while the editor remains open. Inspect the same fields and toolbar after the change. | Evaluate a density or palette on the same working page without mixing style changes with changes of content. |
| [Complete floating editor](../../src/gramlot_examples/pages/05-menus/14_floating_editor.py) | The same editor in a nonmodal floating window, with top toolbar, fields and bottom Save/Cancel. | Apply Save and Cancel to a floating editing frame. |

### Editors

Clarify what the user edits and when the edit is accepted. A live draft, a rich-text view of that draft and a saved snapshot can each show different things after a keystroke.

| Lesson | Try this and observe the result | What you can now decide or explain |
| --- | --- | --- |
| [Code editor](../../src/gramlot_examples/pages/06-editors/01-base.py) | Edit the draft and save a snapshot. Keep typing: the live draft changes while the saved version stays unchanged until you save again. | Distinguish a live code draft from its saved snapshot. |
| [Editor options](../../src/gramlot_examples/pages/06-editors/02-options.py) | Open the editor's Options drawer and change wrapping or font size. The draft remains; changing Language and sample intentionally replaces it. | Change wrapping or font size while retaining the draft. |
| [HTML editor](../../src/gramlot_examples/pages/06-editors/03-html.py) | Edit the code, then switch to Preview and Rich text. The three views share one draft; Preview displays the HTML without running its scripts. | Edit one HTML draft through code, preview and rich text. |
| [Markdown editor](../../src/gramlot_examples/pages/06-editors/04-markdown.py) | Edit a heading and compare Code, Preview and Rich text. The views share the same Markdown; use Code for complex blocks. | Edit Markdown through multiple views and choose Code for complex blocks. |
| [Typst and PDF](../../src/gramlot_examples/pages/06-editors/05-typst.py) | Edit the sample document and inspect its preview, then generate the PDF. Compilation runs locally; this example uses bundled fonts and no external includes. | Compile a local Typst document and generate its PDF. |
| [Image annotations](../../src/gramlot_examples/pages/06-editors/06-drawing.py) | Choose **Arrow**, **Draw** or **Circle** and drag on the plan. | Store editable image annotations in a Bag. |

### Tools

These pages are for people modifying the interface itself. Inspect Source changes and preview their effect after you are comfortable editing ordinary Data.

| Lesson | Try this and observe the result | What you can now decide or explain |
| --- | --- | --- |
| [Live Source playground](../../src/gramlot_examples/pages/07-tools/01-live_source.py) | Create an item, change its content and remove it. Compare the Source tree and rendered page; removing the animated section also disposes its timer. | Edit the live Source tree and inspect the rendered result. |
| [Visual editor](../../src/gramlot_examples/pages/07-tools/02-visual_source.py) | Open **Tools → Advanced tools → Visual editor**. This is a full-page tool. | Construct a page visually and edit widget parameters. |

### Composition and reuse

Try two independent instances or two ways of triggering the same operation. The examples teach where to place a method and which state belongs to each caller.

| Lesson | Try this and observe the result | What you can now decide or explain |
| --- | --- | --- |
| [Reusable color maker](../../src/gramlot_examples/pages/08-composition/01-color_maker.py) | Open the palette, select Background, Text or Shadow and move a slider. Random changes only the selected block; the three editors use the same method under different datapaths. | Give repeated color controls independent state. |
| [Prime sieve](../../src/gramlot_examples/pages/08-composition/02-sieve.py) | Press Step to discover 2, then again to cross out 4. Start animates the same operation; Pause preserves progress and Reset restores the grid while keeping the chosen speed. | Step, pause and resume the same sieve calculation. |

### Grouplets

Use these when an editor is composed from reusable or remote sections. Reopen a section and check that its record survives; then load a second instance and verify its draft is separate.

| Lesson | Try this and observe the result | What you can now decide or explain |
| --- | --- | --- |
| [Customer details](../../src/gramlot_examples/pages/09-grouplets/01-remote_fragment.py) | Change customer type, edit contact details and return to the previous type: its draft remains available. Edit several fields and compare the preview. Text fields update as you type. Open the Inspector to see the distinct Data paths. Reloading the browser page resets the sample; there is no database save in this lesson. | Retain contact drafts while switching customer type. |
| [Independent address editors](../../src/gramlot_examples/pages/09-grouplets/02-independent_instances.py) | Edit the delivery address for an order while its billing address remains unchanged. Edit several fields and compare the preview. Text fields update as you type. Open the Inspector to see the distinct Data paths. Reloading the browser page resets the sample; there is no database save in this lesson. | Reuse an address editor twice with isolated datapaths. |
| [Nested grouplets](../../src/gramlot_examples/pages/09-grouplets/03-nested_fragments.py) | Edit the site contact, address and access notes, then reload the composed section without losing the draft. Edit several fields and compare the preview. Text fields update as you type. Open the Inspector to see the distinct Data paths. Reloading the browser page resets the sample; there is no database save in this lesson. | Compose nested editing blocks and preserve their draft. |
| [Order cards](../../src/gramlot_examples/pages/09-grouplets/04-order_cards.py) | Review customer, invoice and delivery sections; fold nested cards, mark checks and reload without losing the draft. | Compose foldable order cards and restore their state. |
| [Card actions](../../src/gramlot_examples/pages/09-grouplets/05-card_actions.py) | Arrange delivery, cancel or confirm scoped Clear, and lock it when invoiced; order and invoice details remain. | Apply a confirmed or locked action to the intended card. |
| [Card guides](../../src/gramlot_examples/pages/09-grouplets/06-card_guides.py) | Complete customer and delivery details with contextual guides, including help on folded and nested cards. | Attach guidance to the relevant nested or folded card. |

### Real-time

Ask where the samples come from. A timer can produce local values, while microphone analysis requires the browser’s permission and a live audio source.

| Lesson | Try this and observe the result | What you can now decide or explain |
| --- | --- | --- |
| [Streaming sine waves](../../src/gramlot_examples/pages/10-realtime/01-streaming.py) | Pause or change the rate of a rolling 600-sample signal. | Control the rate of a rolling signal and pause it. |
| [Microphone analysis](../../src/gramlot_examples/pages/10-realtime/02-audio_spectrum.py) | Press **Play** and grant microphone access. Speak or make a sound: the waveform shows amplitude over time, while the spectrum shows energy by frequency. Press **Stop** to release the microphone. HTTPS or localhost is required. | Turn microphone samples into waveform and spectrum views. |

## Chart

### Simple charts

Compare the shape of the data first: pie or donut requires parts of a total, whereas scatter requires pairs of measurements.

| Lesson | Try this and observe the result | What you can now decide or explain |
| --- | --- | --- |
| [Pie and donut](../../src/gramlot_examples/chart_gallery/pages/01-simple/01-shares.py) | Open **Chart** in the grid toolbar. Open **Chart settings** to choose compatible engines, types and measures. Search in the grid while the floating chart stays open: the chart follows the filtered rows. Clear search to restore them. Close and reopen the chart: your configuration is retained. | Show a part-to-whole breakdown as pie or donut. |
| [Scatter points](../../src/gramlot_examples/chart_gallery/pages/01-simple/02-points.py) | Open **Chart** in the grid toolbar. Open **Chart settings** to choose compatible engines, types and measures. Search in the grid while the floating chart stays open: the chart follows the filtered rows. Clear search to restore them. Close and reopen the chart: your configuration is retained. | Plot paired numeric observations on two axes. |

### 3D charts

A second category and a numeric lattice are different inputs. Choose the lesson matching the structure of the measurements you have.

| Lesson | Try this and observe the result | What you can now decide or explain |
| --- | --- | --- |
| [3D bars](../../src/gramlot_examples/chart_gallery/pages/02-3d/01-bars_3d.py) | Open **Chart** in the grid toolbar. Open **Chart settings** to choose compatible engines, types and measures. Search in the grid while the floating chart stays open: the chart follows the filtered rows. Clear search to restore them. Close and reopen the chart: your configuration is retained. | Compare values across two categorical dimensions in 3D. |
| [Points and surfaces](../../src/gramlot_examples/chart_gallery/pages/02-3d/02-surface.py) | Open **Chart** in the grid toolbar. Open **Chart settings** to choose compatible engines, types and measures. Search in the grid while the floating chart stays open: the chart follows the filtered rows. Clear search to restore them. Close and reopen the chart: your configuration is retained. | Use a numeric lattice for a surface, point cloud or line view. |

### Maps

Use a map when the question is geographic. The important link is between the record’s identifier and a territory in the geometry.

| Lesson | Try this and observe the result | What you can now decide or explain |
| --- | --- | --- |
| [Territories](../../src/gramlot_examples/chart_gallery/pages/03-maps/01-territories.py) | Open **Chart** in the grid toolbar. Open **Chart settings** to choose compatible engines, types and measures. Search in the grid while the floating chart stays open: the chart follows the filtered rows. Clear search to restore them. Close and reopen the chart: your configuration is retained. | Join tabular values to territories on a GeoJSON map. |

### Charts · Value and chart types

Select by the question: a current level, a distribution, a hierarchy, a time series or a flow. A useful test is to change or remove one required input and predict the result.

| Lesson | Try this and observe the result | What you can now decide or explain |
| --- | --- | --- |
| [Gauges](../../src/gramlot_examples/base/pages/86-chart-types/gauges.py) | Move **Value**. The three gauges at the top follow it. Set **Value** above **Max** or below **Min**: the dial stops at its end, the text still shows the real value. Change **Min** and **Max** to rescale the dial. | Show one value relative to a range and thresholds. |
| [Funnel](../../src/gramlot_examples/base/pages/86-chart-types/funnel.py) | Edit a number in the **Deals** column: double-click the cell, type, press Enter. The funnel redraws with the new width. Empty a cell: that stage disappears from the funnel; it is never drawn as zero. Type `0` to draw a zero. | Represent successive stages as a funnel. |
| [Radar](../../src/gramlot_examples/base/pages/86-chart-types/radar.py) | Edit a score in the grid. The polygon of that product moves on the axis of that criterion. | Compare several criteria on radial axes. |
| [Parallel coordinates](../../src/gramlot_examples/base/pages/86-chart-types/parallel.py) | Edit a value in the grid. The line of that car bends at the axis of that column. Drag along an axis in the chart to brush the lines that pass through that range. | Follow one observation across parallel numeric axes. |
| [Heatmap](../../src/gramlot_examples/base/pages/86-chart-types/heatmap.py) | Edit a number in **Events**. The cell of that day and hour changes color, and the color scale follows the new minimum and maximum of the data. | Encode a weekday-by-hour matrix using color. |
| [Sankey](../../src/gramlot_examples/base/pages/86-chart-types/sankey.py) | Change an **Amount**. The link widens or narrows. Rename a **To** value: the node is renamed or a new node appears. | Represent flows between nodes and diagnose a cycle. |
| [Candlestick](../../src/gramlot_examples/base/pages/86-chart-types/candlestick.py) | Edit a price in the grid. The candle of that day moves. | Map open, high, low and close values to one candle. |
| [Boxplot](../../src/gramlot_examples/base/pages/86-chart-types/boxplot.py) | Edit a statistic in the grid. The box of that team changes. | Describe a distribution using five summary statistics. |
| [Treemap](../../src/gramlot_examples/base/pages/86-chart-types/treemap.py) | Pick a parent in the selector. The grid shows the children of that parent. Edit an **Amount** of a cost item: its rectangle and the rectangle of every parent above it change. | Compare a hierarchy as nested areas and drill down. |
| [Sunburst](../../src/gramlot_examples/base/pages/86-chart-types/sunburst.py) | Pick a parent in the selector. The grid shows the children of that parent. Edit an **Amount** of a cost item: its arc and the arcs of every parent above it change. | Read the same kind of hierarchy as rings and zoom into a branch. |
| [When a chart cannot be drawn](../../src/gramlot_examples/base/pages/86-chart-types/diagnosis.py) | Set **Close column** to None. The candlestick needs four measures: in place of the chart a notice says that it received three. Press **More info**: the dialog says what is wrong, what was expected, what was received and how to fix it, then lists the columns the candlestick reads. | Diagnose a missing chart field from its validation notice. |

## Advanced

### DB Select

Choose a database identity, then inspect its caption. A user choosing several eligible identities has a different task from loading all the matching records.

| Lesson | Try this and observe the result | What you can now decide or explain |
| --- | --- | --- |
| [State and customer](../../src/gramlot_examples/base/pages/81-asqueel/01-state_customers.py) | Filter customers by the selected state. | Filter customer choices by the current state. |
| [Multiple customers](../../src/gramlot_examples/base/pages/81-asqueel/02-checkbox_customers.py) | Choose a state, then tick several customers in the popup. The complete eligible list is loaded. | Select several eligible customers from a state-filtered list. |

### DB Selection

Use a collection query when the user wants a list of matching customers. Change the state and compare the returned rows.

| Lesson | Try this and observe the result | What you can now decide or explain |
| --- | --- | --- |
| [Customers by state](../../src/gramlot_examples/base/pages/87-db-selection/01-customer_list.py) | Choose a state to read up to 25 customers. | Read a bounded collection of customers for the chosen state. |

### DB Record

Use an explicit record read when selection alone should keep the current detail untouched. Cancel and Confirm are both meaningful results to test.

| Lesson | Try this and observe the result | What you can now decide or explain |
| --- | --- | --- |
| [Customer record](../../src/gramlot_examples/base/pages/88-db-record/01-customer_record.py) | Look up one customer and inspect the address and state. | Confirm the selected customer's name before loading the record by ID. |

### Grid

Load a bounded set of invoice rows, then search it locally. Ask which work belongs to the database and which work is confined to the already loaded rows.

| Lesson | Try this and observe the result | What you can now decide or explain |
| --- | --- | --- |
| [Grid on a database query](../../src/gramlot_examples/base/pages/82-grid-database/02-invoice_rows.py) | Load up to 100,000 invoice rows with related customers and products, then search and sort them in the browser. | Fetch related invoice rows, then search and sort the loaded result locally. |

### Asqueel · Invoice relations

Compare three ways to look at invoices: flattened query rows, paths available in the model, and actual records opened on demand.

| Lesson | Try this and observe the result | What you can now decide or explain |
| --- | --- | --- |
| [Follow invoice relations](../../src/gramlot_examples/base/pages/89-invoice-relations/01-invoice_relations.py) | Follow invoice lines to their invoice, customer and product. | Follow relations from invoice lines to customer and product in a grid. |
| [Explore the invoice model](../../src/gramlot_examples/base/pages/89-invoice-relations/02-model_tree.py) | Inspect customer fields and expand the relations to invoices, invoice lines and products. | Discover field names and relation paths in the model tree. |
| [Browse customer invoices](../../src/gramlot_examples/base/pages/89-invoice-relations/03-customer_invoices.py) | Expand a customer and an invoice to inspect its lines and products. | Expand actual customer records to invoices, lines and products on demand. |

### PageStore and WebSocket

Work out who owns the shared state before wiring two pages together. A mirrored value, a request addressed to a store and a message sent to another page are distinct operations.

| Lesson | Try this and observe the result | What you can now decide or explain |
| --- | --- | --- |
| [Bidirectional Bag binding](../../src/gramlot_examples/advanced_gallery/pages/90-page_store/01_bidirectional.py) | Two client Bags share one server branch through dataBinder. | Bind two client Bags to one branch of a server store. |
| [Publish a customer request](../../src/gramlot_examples/advanced_gallery/pages/90-page_store/02_customer_lookup.py) | Publish a key; a subscribed PageStore controller puts the record and outcome in its Bag. | Publish a customer key and read the resulting record and outcome. |
| [Publish from a page family](../../src/gramlot_examples/advanced_gallery/pages/90-page_store/03_family.py) | Direct and nested iframes and connected windows publish through the primary's single WebSocket. | Share a primary page's WebSocket with connected frames or windows. |
| [Publish to another page](../../src/gramlot_examples/advanced_gallery/pages/90-page_store/05_cross_page.py) | A child window publishes to the PageStore of another page owned by the same owner. | Address a message to another page. |

### Chat

Use a conversation to inspect how replies reach the page after an action. Some replies can contain an interactive piece of Source.

| Lesson | Try this and observe the result | What you can now decide or explain |
| --- | --- | --- |
| [Echo and interactive replies](../../src/gramlot_examples/advanced_gallery/pages/92-chat/01-echo.py) | A bound conversation with text, feedback and interactive Source replies. | Receive both text and interactive Source replies in a bound conversation. |

### AI assistants

These are service-backed integrations. Follow the user request and the returned content; provider configuration is a prerequisite for trying the full interaction.

| Lesson | Try this and observe the result | What you can now decide or explain |
| --- | --- | --- |
| [AI chat with images](../../src/gramlot_examples/advanced_gallery/pages/93-ai/01-chat.py) | Talk with an Anthropic model and ask it to draw: the server PageStore calls Anthropic and OpenAI, the page receives text and Source. | Receive model text and generated images through a PageStore. |
| [Visual editor with assistant](../../src/gramlot_examples/advanced_gallery/pages/93-ai/02-visual_editor.py) | Describe a change in words: the assistant reads the Gramlot manuals and edits the Source of the visual editor one validated step at a time. | Inspect how an assistant edits a visual Source tree in validated steps. |
