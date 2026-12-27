# Smart SSH Key Manager: Fleet Access Sketch

Node.js sketch for pushing an SSH public key to a fleet of Linux servers and summarising authentication log risk with a model.

Full write-up: https://muhammadrauf.com/smart-ssh-key-manager-fleet-access/

## Honest scope, read first

Checked on 2026-12-27 by static trace and syntax checks of the complete repository. Three of the four source files, the API, fleet manager, and log analyzer, contain escaped template literals and cannot load as committed. The test file is Jest style while the package test script runs it directly with Node. There is no lockfile and no frontend, despite the portal language. Dependencies were not installed, and the server, SSH connections, the model, and tests were not run.

Do not use this sketch against production servers. The API has no authentication or authorisation, accepts any origin CORS, and takes the admin private key plus an arbitrary server list in the request body. Host key verification is not configured. Key distribution only appends supplied text to authorized_keys: no key validation, fingerprint, owner record, expiry, duplicate check, permission check, login verification, removal, rotation, or rollback. Real log extraction is not implemented; mock hosts return invented log lines, and the mock analyzer returns a fixed verdict. Model ban recommendations are not schema validated and no firewall action exists.

## What exists

- Express API definition with key distribution and security audit endpoints
- ssh2 fleet manager definition for appending a public key
- Mock authentication log and mock intrusion verdict
- Model log analyzer definition
- Two Jest style tests for missing admin key and mock host success

## Installation

```bash
git clone https://github.com/muhammadrauf786/Smart-SSH-Key-Manager.git
cd Smart-SSH-Key-Manager
npm install
npm start
```

Node.js 18 or newer is the intended baseline. The documented start command will fail until source syntax is repaired. Never send a real admin private key to this sketch.

## Safer workflow

1. Inventory and fingerprint every existing key, assign owners, remove orphans.
2. Prefer short lived SSH certificates issued after identity login and approval.
3. If authorized_keys remains, render it from reviewed inventory with staged rollout and rollback.
4. Use a bastion, verified host keys, scoped credentials, and full audit records.
5. Count authentication failures deterministically before any model summary or ban.

## Testing

Needed coverage: clean startup, Jest runner, key validation, duplicate handling, removal, expiry, wrong host key, partial fleet failure, rollback, mock labelling, and ban validation.

## Limitations

- Three source files cannot load as committed, wrong test runner, no lockfile, no frontend
- No authentication, authorisation, rate limiting, or request validation
- Admin private key travels in request body, arbitrary server list accepted
- No host key verification, key validation, owner record, expiry, removal, or rollback
- Real log extraction not implemented, mock verdict fixed
- Model ban list unvalidated, no firewall integration

## Contributing

See CONTRIBUTING.md. Synthetic hosts, keys, and logs only.

## License

MIT License. See the `LICENSE` file for details. Copyright holder Muhammad Rauf as stated in that file.

Maintainer: Muhammad Rauf. Related AI automation work: https://muhammadrauf.com/ai-solutions/
