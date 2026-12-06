# HB Citadel — Honey Badger security baseline

Adopts [HBSS 1.0](https://github.com/James-HoneyBadger/James-HoneyBadger/blob/main/SECURITY-STANDARD.md). Adoption is not certification. Risk tier **3**: the toolkit handles credentials, private keys, encrypted containers and user files. Reassess when authority or exposure changes.

## Control mapping

| Control | Existing controls and evidence | Outstanding qualification |
|---|---|---|
| HBSS-01 Local-first | Local CLI and sandboxed desktop; no listener; desktop network-request regression check. | Review subprocesses and packaged applications on supported platforms. |
| HBSS-02 Authorization | Manifest capabilities, dry-run, explicit overwrite flags, restricted IPC and renderer sandbox. | Review file identity, concurrent writes and confirmation boundaries. |
| HBSS-03 Secrets | GitHub secret-scanning API returned zero open alerts on 2026-12-05. | Independent source/history scanner unavailable locally; record before release. Never publish real secrets or rotate keys without owner approval. |
| HBSS-04 Dependencies | Locked npm dependencies, runtime audit and high/critical build audit. | Eleven moderate development findings; major tar override requires compatibility evidence; advisory closure on main not yet verified. |
| HBSS-05 Input validation | Argument/manifest validation, bounded IPC text and audit requests, parser corpus, expensive KDF opt-in. | Extend resource, path and malformed-input tests. |
| HBSS-06 Sensitive data | Sealed keystore, owner-only Unix permissions, authenticated containers, audit argument names only. | Qualify Windows ACLs, crash/backup/restore behavior and exported plaintext handling. Config, audit, OS caches and exported plaintext are not generally encrypted. |
| HBSS-07 AI/MCP | No AI or MCP execution interface in this application. | Not applicable to current shipped interface; reassess before adding one. |
| HBSS-08 Network | No listening service; desktop session denies non-local requests. | No TLS server/client qualification needed for current scope; audit optional subprocess behavior. |
| HBSS-09 Release integrity | Read-only default CI permissions, locked dependencies, release checksum/signature workflow, restricted temporary signing-key file. | Review action pinning, signing-key custody, installer authenticity and reproducibility evidence. Unsigned artifacts are not authenticated. |
| HBSS-10 Regression evidence | Unit, integration, negative parser/IPC tests and real Electron E2E; cross-platform package smoke CI added. | Record exact candidate commit and results; skipped cases and untested platforms are gaps. |
| HBSS-11 Threat model | [SECURITY.md](SECURITY.md), [architecture](docs/ARCHITECTURE.md), [compatibility](docs/COMPATIBILITY.md). | Review residual risks and current platform matrix before release. |
| HBSS-12 Reporting | Private GitHub advisory route and supported-version policy in SECURITY.md. | No promised SLA; review reports as capacity permits. |

## Release gate

Record commit, tool versions, test results, scanner coverage, unsupported platforms and unresolved risks in the engineering notes. Require maintainer approval; no release of affected functionality with unresolved exploitable critical/high issues. Other residual risks require explicit disposition. Preserve legacy state, report and container contracts. Do not overwrite public release tags, ship real test data, or publish sensitive findings before remediation. See [current engineering review](docs/engineering/2026-12-05-review.md).

## Candidate status

The 1.2.0 development candidate has been rebranded without changing the version or publishing a release. Local macOS ARM64 / Node 24.11.0: 611 tests passed, five skipped, 59 files; typecheck and CLI/desktop builds passed; 10 real Electron checks passed in development and again against the unsigned macOS ARM64 packaged executable. Documentation checks passed (16/16), including correct refusal of Linux-only inventory on macOS. Both former commands and the new hb-citadel command resolve the same SHA-256 test vector. The security candidate's Node 22 Linux CI passed ten jobs; the new three-OS packaging matrix is pending. No independent crypto review, full history scan, signed installer, or release qualification is claimed.
