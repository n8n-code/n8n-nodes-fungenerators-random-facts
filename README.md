# @n8n-dev/n8n-nodes-fungenerators-random-facts

![fungenerators-random-facts Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-fungenerators-random-facts.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-fungenerators-random-facts)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing fungenerators-random-facts API integrations by hand.**

Every time you connect n8n to fungenerators-random-facts, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to fungenerators-random-facts took 5 minutes, not half a day?**

This node gives you **5+ resources** out of the box: **Fact Of The Day**, **Number Facts**, **Random Facts**, **On This Day**, **Private Facts**: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-fungenerators-random-facts
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-fungenerators-random-facts`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **fungenerators-random-facts API** → paste your API key
3. Drag the **fungenerators-random-facts** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Fact Of The Day</b> (2 operations)</summary>

- Get Fact Fod
- Get Fact Fod Categories

</details>

<details>
<summary><b>Number Facts</b> (1 operations)</summary>

- Get Fact Numbers

</details>

<details>
<summary><b>Random Facts</b> (4 operations)</summary>

- Get Fact
- Get Fact Categories
- Get Fact Random
- Get Fact Search

</details>

<details>
<summary><b>On This Day</b> (3 operations)</summary>

- Get Fact Onthisday Born
- Get Fact Onthisday Died
- Get Fact Onthisday Event

</details>

<details>
<summary><b>Private Facts</b> (3 operations)</summary>

- Delete Fact
- Get Fact
- Put Fact

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from fungenerators-random-facts docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official fungenerators-random-facts OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **fungenerators-random-facts** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the fungenerators-random-facts API updates, this node updates too.

---


## License

MIT © [kelvinzer0](https://github.com/n8n-code)
