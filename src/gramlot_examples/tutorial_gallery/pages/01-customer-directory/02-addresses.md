# Reuse an address form

Ada wants parcels sent to **Rome** and invoices sent to **Milan**. Fill in those cities. Change Shipping city to **Turin**. Look at the two previews: one changes and the other still says Milan.

Open **Code**. The same address helper builds both editors. Each caller gives its formlet a different **datapath**, the branch where relative bindings start. The city field therefore reads and writes either the shipping city or the billing city. The dot in its path makes that location relative to its own formlet.

**Check your understanding.** Where would you add a postal code for both addresses? Add the field once in the helper. Both forms acquire it and each instance keeps its own value.
