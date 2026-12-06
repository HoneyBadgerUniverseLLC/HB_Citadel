# Tool reference

Every tool in the catalogue, with an example invocation and the output it produced. The examples are run by `scripts/tool-reference.py`, and the output below is a snapshot from one machine — hostname, uptime, and paths belong to whichever machine generated this file, so regenerate it before quoting a number.

Public snapshot: local paths are redacted; host inventory and generated passwords are omitted.

`scripts/check-tool-reference.sh` fails when a tool exists that this file does not mention, so a new tool cannot ship undocumented.

Generated 2026-12-05 on Darwin arm64 with `gimlet-works 1.3.0`.

## Crypto

### `crypto.decrypt`

Decrypt a file — Open an authenticated container with its passphrase  
*writes, engine*

```console
$ gimlet-works crypto.decrypt input=<temporary-fixture>/photo.gimlet passphrase_env=DEMO_PASSPHRASE output=<temporary-fixture>/decrypted.jpg
✔ crypto.decrypt  (79 ms)
  decrypted <temporary-fixture>/photo.gimlet → <temporary-fixture>/decrypted.jpg (chacha20-poly1305, 1 chunk(s))

Data
  {
    "input": "<temporary-fixture>/photo.gimlet",
    "output": "<temporary-fixture>/decrypted.jpg",
    "algorithm": "chacha20-poly1305",
    "container_version": 2,
    "chunks": 1,
    "plaintext_bytes": 195,
    "dry_run": false
  }
```

### `crypto.encrypt`

Encrypt a file — Seal a file into an authenticated container using a passphrase (Argon2id + AEAD)  
*writes, engine*

```console
$ gimlet-works crypto.encrypt input=<checkout>/packages/engine/test/fixtures/photo-exif-gps.jpg output=<temporary-fixture>/example.gimlet passphrase_env=DEMO_PASSPHRASE
✔ crypto.encrypt  (79 ms)
  encrypted <checkout>/packages/engine/test/fixtures/photo-exif-gps.jpg → <temporary-fixture>/example.gimlet (chacha20-poly1305, argon2id, 1 chunk(s))

Data
  {
    "input": "<checkout>/packages/engine/test/fixtures/photo-exif-gps.jpg",
    "output": "<temporary-fixture>/example.gimlet",
    "algorithm": "chacha20-poly1305",
    "kdf": "argon2id",
    "recipients": null,
    "plaintext_bytes": 195,
    "container_bytes": 265,
    "dry_run": false
  }
```

### `crypto.gpg-encrypt`

Encrypt for a GnuPG recipient — Produce an OpenPGP message with the system gpg, for people who already have GPG keys  
*writes, engine*

```console
$ gimlet-works crypto.gpg-encrypt input=<checkout>/packages/engine/test/fixtures/photo-exif-gps.jpg recipient= output=<temporary-fixture>/photo.gpg
gimlet-works: invalid arguments: missing required argument 'recipient'
```

### `crypto.gpg-verify`

Verify a GnuPG signature — Check a detached signature with the system gpg and its keyring  
*engine*

```console
$ gimlet-works crypto.gpg-verify input=<checkout>/packages/engine/test/fixtures/photo-exif-gps.jpg signature=<temporary-fixture>/photo.gpg.sig
gimlet-works: not found: <temporary-fixture>/photo.gpg.sig
```

### `crypto.inspect`

Inspect a container — Report the cipher, KDF parameters, and lengths of an encrypted container  
*engine*

```console
$ gimlet-works crypto.inspect input=<temporary-fixture>/photo.gimlet
✔ crypto.inspect  (1 ms)
  <temporary-fixture>/photo.gimlet · chacha20-poly1305 · argon2id · 19 MiB · 2 iteration(s) · 1 lane(s) · chunked

Data
  {
    "path": "<temporary-fixture>/photo.gimlet",
    "container_version": 2,
    "streaming": true,
    "max_chunk_bytes": 65552,
    "algorithm": "chacha20-poly1305",
    "kdf": "argon2id",
    "memory_kib": 19456,
    "time_cost": 2,
    "lanes": 1,
… 5 more line(s)
```

### `crypto.key-export`

Export a key — Write a key from the keystore to a key file; the secret needs an explicit flag  
*writes, engine*

```console
$ gimlet-works crypto.key-export selector=demo output=<temporary-fixture>/example.pub passphrase_env=DEMO_PASSPHRASE
✔ crypto.key-export  (77 ms)
  exported 'demo' to <temporary-fixture>/example.pub

Data
  {
    "label": "demo",
    "kind": "ed25519",
    "public_key": "f75f8951b714f4b311e3e1171903f9f8f9f3ef7b2a456f3a1033cbb6e5cf4016",
    "output": "<temporary-fixture>/example.pub",
    "secret": false,
    "dry_run": false
  }
```

### `crypto.key-import`

Import a key — Add a key from a key file into the sealed keystore  
*writes, engine*

```console
$ gimlet-works crypto.key-import key=<temporary-fixture>/example.pub label=imported public_only=true passphrase_env=DEMO_PASSPHRASE
✔ crypto.key-import  (152 ms)
  imported 'imported' (ed25519) into <temporary-fixture>/home/keystore.gimlet

Data
  {
    "id": "8951669299c2bc26",
    "label": "imported",
    "kind": "ed25519",
    "public_key": "f75f8951b714f4b311e3e1171903f9f8f9f3ef7b2a456f3a1033cbb6e5cf4016",
    "has_secret": false,
    "keys": 2,
    "dry_run": false
  }
```

### `crypto.key-list`

List keys — List the keys in the sealed keystore: id, label, kind, and public key  
*engine*

```console
$ gimlet-works crypto.key-list passphrase_env=DEMO_PASSPHRASE
✔ crypto.key-list  (79 ms)
  2 key(s): 2 signing, 0 recipient(s)

Data
  {
    "path": "<temporary-fixture>/home/keystore.gimlet",
    "count": 2,
    "keys": [
      {
        "id": "3be769351f9c66ac",
        "label": "demo",
        "kind": "ed25519",
        "public_key": "f75f8951b714f4b311e3e1171903f9f8f9f3ef7b2a456f3a1033cbb6e5cf4016",
        "created_at": "2026-12-06T04:59:12.411Z"
… 10 more line(s)
```

### `crypto.key-rotate`

Rotate the keystore passphrase — Re-seal every key under a new passphrase; key material is not regenerated  
*writes, engine*

```console
$ gimlet-works crypto.key-rotate passphrase_env=DEMO_PASSPHRASE new_passphrase_env=DEMO_NEW_PASSPHRASE --dry-run
✔ crypto.key-rotate  (77 ms)
  would re-seal 2 key(s) under a new passphrase

Data
  {
    "path": "<temporary-fixture>/home/keystore.gimlet",
    "keys": 2,
    "scope": "seal",
    "dry_run": true
  }
```

### `crypto.keygen`

Generate a key — Create an Ed25519 signing key or an X25519 recipient key, in files or in the sealed keystore  
*writes, engine*

```console
$ gimlet-works crypto.keygen label=example kind=ed25519 keystore=true passphrase_env=DEMO_PASSPHRASE
✔ crypto.keygen  (151 ms)
  added 'example' to <temporary-fixture>/home/keystore.gimlet

Data
  {
    "algorithm": "ed25519",
    "kind": "ed25519",
    "label": "example",
    "id": "6e9716546dea6e3e",
    "public_key": "{\n  \"algorithm\": \"ed25519\",\n  \"public_key\": \"552032a355e006cf0ccec0740ea771771b38c8658c003ddbdcf3b71fb1917a05\"\n}",
    "stored": "keystore",
    "secret_path": null,
    "public_path": null,
    "dry_run": false
… 1 more line(s)
```

### `crypto.pass-audit`

Password audit — Offline strength and pattern audit of an existing password  
*engine*

```console
$ gimlet-works crypto.pass-audit password_env=DEMO_PASSPHRASE
✔ crypto.pass-audit  (0 ms)
  score 4 of 4, 117.7 bits, 0 issue(s)

Data
  {
    "length": 20,
    "entropy_bits": 117.7,
    "score": 4,
    "issues": [],
    "classes": {
      "lowercase": true,
      "uppercase": false,
      "digit": false,
      "symbol": true
… 2 more line(s)
```

### `crypto.passgen`

Generate passwords — Cryptographically secure passwords with an estimated entropy budget  
*engine*

```console
$ gimlet-works crypto.passgen length=24
(omitted from public reference; run locally)
```

### `crypto.sha256`

SHA-256 digest — Hash text or a file with SHA-256  
*engine*

```console
$ gimlet-works crypto.sha256 path=<checkout>/packages/engine/test/fixtures/photo-exif-gps.jpg
✔ crypto.sha256  (1 ms)
  sha256:fb6b9d85c1b2cb8fb511aed587e253a9a9d9a720ba019f4384cd5169c93ea152

Data
  {
    "sha256": "fb6b9d85c1b2cb8fb511aed587e253a9a9d9a720ba019f4384cd5169c93ea152",
    "size_bytes": 195,
    "source": "<checkout>/packages/engine/test/fixtures/photo-exif-gps.jpg",
    "backend": "node"
  }
```

### `crypto.sign`

Sign a file — Produce a detached Ed25519 signature for a file  
*writes, engine*

```console
$ gimlet-works crypto.sign input=<checkout>/packages/engine/test/fixtures/photo-exif-gps.jpg key=<temporary-fixture>/signing.key output=<temporary-fixture>/example.sig
✔ crypto.sign  (2 ms)
  signed <checkout>/packages/engine/test/fixtures/photo-exif-gps.jpg

Data
  {
    "input": "<checkout>/packages/engine/test/fixtures/photo-exif-gps.jpg",
    "signature": "<temporary-fixture>/example.sig",
    "algorithm": "ed25519",
    "signature_hex": "d96415c2a810a573164d8064dabb9c76e2edec00e538e05bd8e93168918fb194078f604d81d7e6214127eaa590966934935c5c913661aa1d365326e7e93a4704",
    "dry_run": false
  }
```

### `crypto.verify`

Verify a signature — Check a detached Ed25519 signature against a public key  
*engine*

```console
$ gimlet-works crypto.verify input=<checkout>/packages/engine/test/fixtures/photo-exif-gps.jpg signature=<temporary-fixture>/setup.sig key=<temporary-fixture>/demo.pub
✔ crypto.verify  (2 ms)
  <checkout>/packages/engine/test/fixtures/photo-exif-gps.jpg: signature is valid

Data
  {
    "input": "<checkout>/packages/engine/test/fixtures/photo-exif-gps.jpg",
    "signature": "<temporary-fixture>/setup.sig",
    "key": "<temporary-fixture>/demo.pub",
    "public_key": "f75f8951b714f4b311e3e1171903f9f8f9f3ef7b2a456f3a1033cbb6e5cf4016",
    "algorithm": "ed25519",
    "valid": true
  }
```

## Privacy

### `privacy.metadata-scan`

Inspect metadata — Report embedded EXIF, GPS, text, and comment regions in a container  
*engine*

```console
$ gimlet-works privacy.metadata-scan input=<checkout>/packages/engine/test/fixtures/photo-exif-gps.jpg
! privacy.metadata-scan  (1 ms)
  <checkout>/packages/engine/test/fixtures/photo-exif-gps.jpg · jpeg · 3 segments · 177 bytes removable (identity, text, time)

Findings
  ! [medium  ] metadata.present: 177 bytes removable under this policy: Comment, EXIF (including GPS)

Data
  {
    "path": "<checkout>/packages/engine/test/fixtures/photo-exif-gps.jpg",
    "format": "jpeg",
    "size_bytes": 195,
    "metadata_bytes": 177,
    "removable_bytes": 177,
    "policy": "identity, text, time",
… 28 more line(s)
```

### `privacy.metadata-strip`

Remove metadata — Rewrite a file without selected metadata, optionally reducing GPS precision instead of deleting it  
*writes, engine*

```console
$ gimlet-works privacy.metadata-strip input=<checkout>/packages/engine/test/fixtures/photo-exif-gps.jpg output=<temporary-fixture>/stripped.jpg profile=privacy
✔ privacy.metadata-strip  (2 ms)
  cleaned <checkout>/packages/engine/test/fixtures/photo-exif-gps.jpg — removed 177 bytes (identity, text, time)

Data
  {
    "input": "<checkout>/packages/engine/test/fixtures/photo-exif-gps.jpg",
    "output": "<temporary-fixture>/stripped.jpg",
    "format": "jpeg",
    "original_bytes": 195,
    "cleaned_bytes": 18,
    "removed_bytes": 177,
    "policy": {
      "categories": [
        "identity",
… 10 more line(s)
```

### `privacy.metadata-verify`

Verify metadata removal — Assert that a file carries no metadata selected by the policy  
*engine*

```console
$ gimlet-works privacy.metadata-verify input=<checkout>/packages/engine/test/fixtures/photo-exif-gps.jpg
✖ privacy.metadata-verify  (0 ms)
  <checkout>/packages/engine/test/fixtures/photo-exif-gps.jpg carries metadata (identity, text, time)

Findings
  ▲ [high    ] metadata.remaining: <checkout>/packages/engine/test/fixtures/photo-exif-gps.jpg still carries 177 bytes of metadata: Comment, EXIF (including GPS)

Data
  {
    "path": "<checkout>/packages/engine/test/fixtures/photo-exif-gps.jpg",
    "format": "jpeg",
    "metadata_bytes": 177,
    "removable_bytes": 177,
    "policy": "identity, text, time",
    "removable_segments": [
… 4 more line(s)
```

## Sysadmin

### `sysadmin.config-drift`

Configuration drift — Snapshot file hashes under a path and report what changed since  
*writes, native*

```console
$ gimlet-works sysadmin.config-drift input=<temporary-fixture> max_depth=1 snapshot=true
✔ sysadmin.config-drift  (3 ms)
  recorded 9 file(s) as snapshot 'default'

Data
  []
```

### `sysadmin.disk-usage`

Disk usage — Filesystem utilisation with warning and critical thresholds  
*native*

```console
$ gimlet-works sysadmin.disk-usage path=/
(omitted from public reference; run locally)
```

### `sysadmin.failed-login-detector`

Failed logins — Repeated authentication failures, grouped by account and source  
*native*

```console
$ gimlet-works sysadmin.failed-login-detector
(omitted from public reference; run locally)
```

### `sysadmin.file-permissions`

File permissions — Entries anyone may write, and setuid or setgid files, under a path  
*native*

```console
$ gimlet-works sysadmin.file-permissions path=<temporary-fixture> max_depth=1
✔ sysadmin.file-permissions  (2 ms)
  12 entries scanned, 0 issue(s)

Data
  []
```

### `sysadmin.kernel-hardening`

Kernel hardening — Sysctls that expose one user to another, and what this host sets them to  
*native*

```console
$ gimlet-works sysadmin.kernel-hardening
(omitted from public reference; run locally)
```

### `sysadmin.network`

Network interfaces — Interfaces, their state, MTU and address, and the default route  
*native*

```console
$ gimlet-works sysadmin.network
(omitted from public reference; run locally)
```

### `sysadmin.system-info`

System information — Host identity, kernel, uptime, load, CPU, and memory snapshot  
*native*

```console
$ gimlet-works sysadmin.system-info
(omitted from public reference; run locally)
```

### `sysadmin.user-audit`

User audit — uid 0 accounts, missing passwords, shadow permissions, duplicate ids  
*native*

```console
$ gimlet-works sysadmin.user-audit
(omitted from public reference; run locally)
```

## Examples that did not run here

- setup `gpg-key`: (required executable not found)
- setup `gpg-signature`: no output
- `crypto.gpg-encrypt (exit 2)`
- `crypto.gpg-verify (exit 1)`
- `crypto.passgen (intentionally omitted: host or password data)`
- `sysadmin.disk-usage (intentionally omitted: host or password data)`
- `sysadmin.failed-login-detector (intentionally omitted: host or password data)`
- `sysadmin.kernel-hardening (intentionally omitted: host or password data)`
- `sysadmin.network (intentionally omitted: host or password data)`
- `sysadmin.system-info (intentionally omitted: host or password data)`
- `sysadmin.user-audit (intentionally omitted: host or password data)`

