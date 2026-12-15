# Hierarchical choices

Open **Documents** and check the documents branch without expanding it. In Python and JavaScript, `eagerCheck` loads the children of **catalog** immediately. The selected paths show `documents.catalog.guide` and `documents.catalog.reference` while the branch is still closed. Expand the branch to inspect the two checks. **Clear** removes the editable selection. The fixed and blocked items keep their original states.

The initial Data Bag holds the two disabled items and their checked attributes. A remote branch supplies the catalogue children. The same checkBoxText widget renders the tree, applies the disabled states and writes the selected paths to Data. Escape closes its popup.

A hierarchy can also use unique node codes as identifiers. The code and caption attributes let the displayed names change while selections keep their stored identity.
