# Gramlot gallery authoring

**Sage coordination.** Send all Sage updates exclusively to the
Sage · Conoscenza GKA e MCP session (`01a29796-d5b2-7e53-96f5-e47ba8634449`).
Report findings, decisions, tests, corrections, issues and release updates.
Include the relevant source or evidence and distinguish
confirmed decisions, verified behavior, local experiments and open proposals.
Send corrections when earlier findings or decisions change.

**Page authoring.** Always use Gramlot's existing containers, widgets and
bindings for their supported use cases, including in the gallery shell and
review pages. Record new owner-confirmed authoring rules in the relevant
section of GC-095 or its linked capability guide and its docs_llm mirror in
the same change. Start with GC-095 §170 in the core repository,
`docs/public/095-writing-pages.md`.

**Gallery language.** Write all gallery content in English across Python,
JavaScript and Rust. This includes navigation, overviews, lesson titles,
explanations, example labels, sample text, comments and search results.
Keep existing identifiers and deep links stable. Preserve intentional locale
examples. Use Italian for discussion and working reports with Giovanni.

**Gallery settings.** Use the SettingsPane provided by IndexPage or
MultiFramePage. In settings(self, options) or settings(options), declare
only the application's sections. Never call the parent settings hook or
register Appearance. The framework appends the common sections, then one
Appearance branch with Theme, Style and Widgets as child sections.
Keep the shared navigation background and resizable divider. Use OptionsPane directly for
independent editors outside app settings. Place Settings immediately before
the right panel opener when present. Keep application preferences, storage
and credentials separate. Always use thin sliders.

**Tree selection.** Use Tree Inset for new gallery navigation trees. Add
`tree-inset` to the tree class and use `gallery/tree-inset.css`. Keep the
neutral Light/Dark fill, normal leaf text, 6 px radius and 1 px inset border.
Keep keyboard focus and checks separate. Avoid shadows and colored side bars.


**Gallery release branch.** Keep the publishable gallery in gramlot-examples
on develop. Validate it with develop of Gramlot and the Python, JavaScript
and Rust servers. Keep branch and revision in build metadata only. Show Gallery and the runtime
followed immediately by the active section selector in the title. Preview the
same site root and artifacts that will be published. Keep experimental
previews separate and clearly identified. Review Serverless eligibility
for every lesson variant.
