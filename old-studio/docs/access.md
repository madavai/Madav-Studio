# Who may sign in (section 20, step M1)

One list, kept in this repository, says who may sign in to Madav Studio (the web address and, later, the iPhone and iPad app):
`access.json` at the repository's root. The sign-in service, Cloudflare Access, stands before the web address and sends a one-time
code by email to an address its policy allows: the list is enforced there, by the server, never by the app alone.

## The file

```json
{ "people": [
  { "email": "someone@example.com", "role": "editor" },
  { "email": "someone.else@example.com", "role": "viewer", "note": "a note is allowed and ignored" }
] }
```

- One object a person: `email` and `role` (`editor` or `viewer`). An editor has every tool; a viewer reads, filters, presents and
  downloads (`roles.json`, see CLAUDE.md "Roles: editor and viewer").
- An address is one `@`, a dot after it, no spaces; it is compared lower case.
- Refused, with the line it stands on, and **nothing changes anywhere**: an address that is none, an address twice, a role other than
  editor or viewer, an empty list, a list with no editor, a file that is no JSON.
- It starts empty: the first list is the owner's to write and confirm.
- An Apple ID that hides its email matches no list: the email is the identity.

## What the job does

`.github/workflows/access.yml` ("Who may sign in"), started by hand (Actions > Who may sign in > Run workflow), runs
`python -m engine access` (`engine/access.py`):

1. reads `access.json` by the rules above;
2. reads the Access policy and compares: its log says, one line each, who would be **added** and **removed**, which other rules are
   **kept as they are** (a domain, a group...) and how many **stay**;
3. **without "apply" this is a dry run**: nothing is written, here or at Cloudflare;
4. **with "apply"** it replaces only the policy's single-email include rules with the list's addresses (every other rule kept), then,
   once Cloudflare has taken the policy, writes `roles.json` from the list (editors, viewers, `"others": "viewer"`), builds the portal,
   runs the tests and commits `roles.json` and `site/` to `main`.

Safety: with the secret or a variable missing it says what to add and does nothing; a policy with no editor's email or no include rule
is never written; an answer of Cloudflare that is not success stops the run before anything is written here; no secret is printed.

## What the owner adds, once

In GitHub: **DTCKit/DTCKit > Settings > Secrets and variables > Actions**.

| Kind | Name | Value |
|---|---|---|
| Secret | `CF_ACCESS_TOKEN` | the Cloudflare API token below |
| Variable | `CF_ACCOUNT_ID` | the Cloudflare account's id (Cloudflare dashboard: the account's home, "Account ID") |
| Variable | `CF_ACCESS_APP_ID` | the id of the Access application that protects `dtckit.pages.dev` (Zero Trust > Access > Applications > the application: its id is in the address of its page) |
| Variable | `CF_ACCESS_POLICY_ID` | the id of the application's Allow policy that lists the emails (the application > Policies > the policy: its id is in the address of its page) |

**The token** (Cloudflare dashboard > My Profile > API Tokens > Create Token > Custom token): one permission, **Account · Access: Apps
and Policies · Edit**, for that one account; nothing else. Copy it once into the secret `CF_ACCESS_TOKEN`; it is never written in a
file or a chat.

## Running it

1. Write the list in `access.json` (at least one editor) and commit it.
2. Actions > **Who may sign in** > Run workflow, with "apply" **off**: read the log (who would be added and removed, what is kept).
3. If it is right, run it again with "apply" **on**: the policy is set, `roles.json` and the portal are committed to `main`.

On this computer: `python3 -m engine access` (dry run) or `python3 -m engine access --apply`, with the four names set in the
environment; `--file <list.json>` reads another list. `CF_API_BASE` points it at a stand-in server on this computer only (the tests).

## Known limits

- The job is started by hand until the owner has confirmed the first list; it then gets a trigger on a change of `access.json`.
- It sets one policy of one application. A policy shared between applications (a reusable policy) may have to be changed at the
  account's level; the job then stops with Cloudflare's own refusal and changes nothing.
- The emails of the policy's exclude and require rules are left as they are.
- The policy is written with its known fields (name, decision, include, exclude, require and its other settings); a field Cloudflare
  adds later and the job does not know is not sent back.

## The signed token: two settings the owner sets at the host (plan step PF0)
The shared store and the assistant verify the sign-in's signed token once two plain settings of the Pages project exist (Cloudflare
dashboard: Workers & Pages > the project > Settings > Variables and Secrets > Add, type Text, for Production and for Preview):
- `ACCESS_TEAM_DOMAIN`: the sign-in's own address, of the form `<team>.cloudflareaccess.com` (Zero Trust > Settings > Custom Pages
  shows the team's name).
- `ACCESS_AUD`: the application's audience tag (Zero Trust > Access > Applications > the application > Overview, "Application
  Audience (AUD) Tag").
Neither is a secret, and neither is ever written in the repository or in a chat. Publish once more after adding them (a setting
takes effect with the next deployment).
- **Until both are set**: everything as before. The address is taken from the header; nobody is refused who was let through before.
- **Once both are set**: the shared store reads and writes nothing, and the assistant answers nothing, for a request without a sound
  token of this application (401, in words); who made a change is the token's person; and where the roles file cannot be read every
  save is refused (503, "The roles could not be read…") while reads are still answered.
- **A wrong value** (another application's tag, a mistyped address) refuses everyone until it is put right. The page then keeps things
  in each browser and says nothing yet, so after setting them open the app in two browsers and check that an action added in one
  shows in the other.
- **To undo**: delete the two settings (or either one's value and the other) and publish again: everything is as before.
The rule is `who` in `functions/api/store.js` (`docs/reference/company.md`, "The store's doors").

## The store's objects: what the owner binds at the host (step SC-store with DM1)
The shared store keeps its lists in one key until the owner binds its objects. Binding them is two or three plain steps, all at the
host; no secret is involved and nothing is written in the repository or in a chat.
1. **Deploy the objects' Worker once**: in the folder `objects/` of the repository, `npx wrangler deploy` (signed in to the host's
   account). It makes the Worker `studio-store-objects`, which holds one object for the company and one for each person.
2. **Bind it to the Pages project**: Workers & Pages > the project > Settings > Bindings > Add > Durable Object namespace: the
   variable name `STORE_OBJECTS`, the Worker `studio-store-objects`, the class `StoreObject`; for Production (and Preview only if previews
   should share the same lists). Publish once more.
3. **Optional, the pictures by key**: Bindings > Add > R2 bucket: the variable name `STORE_FILES`, a bucket of the owner's (for
   example `studio-files`). Without it a person's pictures stay in their browser, as today.
- **Until step 2 is done**: everything as before: the one key `shared-v1` answers, and a person's own work stays in their browser.
- **Once it is bound**: the first visit carries what the key held into the objects once (the actions, what was removed, the trail:
  the shared lines to the company's object, each person's own lines to theirs); every save is one after the other, so two saves at
  once are both kept; a browser sends only what changed since its last look; the latest 300 actions show and older ones are kept
  ("Show older ones"); and each person's boards, plans and typed or pasted figures follow them to another device.
  The key is left as it was, so step 2 undone gives back the lists as they stood before the binding.
- **To check**: open the app in two browsers signed in as the same person; a board decided in one shows in the other after the tab is
  shown again.
The rules are `objects/rules.js` (run by the Worker and by `tools/check-store.mjs`) and `functions/api/store.js` (`objectsAsk`,
`mineAsk`, `seedOnce`); `docs/reference/company.md`, "The store's objects".

## Roles by the company's directory groups (step SC-sign, observation 340)
For a company with many people the sign-in names **groups of the company's own directory**, never addresses, and each person's
role comes from the groups their signed token carries. Small companies need nothing of this: with no groups set, `access.json`
and `roles.json` work exactly as above.

### In the company's settings
```json
"signin": { "groups": [ { "name": "studio-editors", "role": "editor" },
                        { "name": "studio-readers", "role": "viewer" } ],
            "claim": "groups", "kind": "oidc" }
```
One to three groups (a third if the company wants one, for example a second team of editors), each as the company's directory
names it and `editor` or `viewer`; at least one editors' group. `claim`: the name under which the token lists a person's groups
(`groups` when left out). `kind`: `oidc` when the directory signs people in by OpenID Connect, `saml` when by SAML (`oidc` when
left out). Written wrongly (no editors' group, a name twice, a role other than the two), the build and the job stop and say why:
a company that meant groups never falls back to the lists by mistake.

### What changes
- **The sign-in's policy** (`python3 -m engine access`, the job "Who may sign in"): one include rule a group, of the directory's
  claim (or attribute) and the identity provider named by one more repository variable, `CF_ACCESS_IDP_ID`. The policy's rules of
  one email are removed (the dry run lists them first); every other rule is kept and said. `access.json` and `roles.json` are not
  read; `--apply` sets the policy and writes nothing in the repository (the roles come from the settings at every build).
- **The roles at the store**: the build writes beside the page each group's name as its SHA-256 with its role, never a name or an
  address (`site/roles.json`). The store takes the groups from the **verified** token only: an editors' group makes an editor; any
  other group, no known group or no groups at all, a viewer (reads, never saves). Without the two settings of PF0 above the token is
  not verified, so every save is refused in words until they are set; reads are answered.
- **The page**: holds no list of people or groups; it asks `/api/store?who=1` and gets its own role (and who is signed in). Until
  the answer comes, and when none comes, it shows a viewer's tools; the store is the lock either way.

### What the owner (or the company's admin) does at the host, once
No password, token or secret is written in the repository or in a chat.
1. **Connect the company's directory to the sign-in**: Cloudflare Zero Trust > Settings > Authentication > Login methods > Add new:
   the company's directory as an OpenID Connect or SAML provider (its own steps). Note the provider's **id** (its page's address
   holds it).
2. **Put the groups in the token**: in that provider's settings, add the claim (OpenID Connect: "OIDC Claims"; SAML: "SAML
   attributes") that lists a person's groups, under the name written in `claim` (`groups`). In the directory, the claim must send
   the groups' **names** as they are written in the settings.
3. **Name the groups**: write `signin` in the company's settings (above) with the directory's own group names, and publish.
4. **The variable**: GitHub > DTCKit/DTCKit > Settings > Secrets and variables > Actions > Variables: `CF_ACCESS_IDP_ID`, the
   provider's id from step 1.
5. **The policy**: Actions > Who may sign in > Run workflow with "apply" off; read who is added (the groups) and removed (the
   addresses); then with "apply" on.
6. **The two settings of PF0** (`ACCESS_TEAM_DOMAIN`, `ACCESS_AUD`, above) must be set: roles by group need the verified token.
7. **Check**: sign in as someone of the editors' group and someone of the readers' group, in two browsers: the first has the pencil
   and Upload, the second does not, and a change made by the second is said as kept in this browser only.
- **To undo**: remove `signin` from the settings and publish; the lists of `roles.json` and `access.json` decide again (run the job
  once to put the addresses back in the policy).
- **The seats** are the host's contract (observation 340): a person counts when they sign in, whatever their group.

The rules are `signin` in `engine/company.py`, `plan_groups` in `engine/access.py`, `served` in `engine/build/roles.py` and
`roleOf`, `whoAsk` in `functions/api/store.js` (`docs/reference/company.md`, "Roles by the company's directory groups").
