# Styles and visibility

Change **Text color**, then pick another font size or corner radius. All three fields update the same preview. The field bindings write to the page’s Data and the box reads those values as style attributes.

Clear **visible** and watch the line below the box. The box disappears but keeps its space. Turn visible back on, then select **hidden**. The line moves up because the hidden box releases its space.

To explore precedence, give the **Style** field a text colour and a border. The border appears. The box still takes its text colour from the dedicated Text color field, which has its own binding. Inspect the box to compare its Source pointers with its resolved browser styles.
