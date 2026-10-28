## Architecture
- Keep every Lovable AI prompt, provider call, and private key inside Lovable Cloud Edge Functions; the browser submits only validated feature inputs so provider credentials remain private.
- Let recommendation functions return only an existing package slug and a short explanation; render names, duration, and prices from the app catalog so AI output cannot invent booking terms.
- Treat a travel date as recommendation context, not proof of boat availability; availability is confirmed through the existing booking contact flow.