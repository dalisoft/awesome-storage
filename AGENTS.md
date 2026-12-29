# AGENTS

Contributor & AI-agent guide for `dalisoft/awesome-storage`.

## Automated CI Pre-Flight & Audit Checklist (MUST PASS)

Every external PR is audited automatically by `dalisoft/awesome-ci-action`. Verify **all** items below before opening or updating a PR so CI passes on the first try:

1. **Allowed files:** Edit only `README.md` or `rclone.md` (1 entry per PR).
2. **Markdown formatting (`rumdl`):** Run `rumdl fmt --config .rumdl.toml README.md` and verify `rumdl check --config .rumdl.toml README.md` exits 0.
3. **Signed commits:** Every commit MUST be GPG/SSH-signed (`git commit -S`).
4. **PR title:** Use Conventional Commits format, e.g. `docs(cloud): add ExampleDrive`.
5. **Branch freshness (preferred):** Keep your branch up to date with `master`.
6. **Author eligibility:** GitHub account must be ≥ 60 days old and must have starred `dalisoft/awesome-storage`.
7. **Project / domain age (STRICT):** Domain (RDAP) or GitHub repo must be **≥ 45 days old** (and ≥ 15 GitHub stars for OSS repos). Projects **≤ 15 days old** are strictly rejected and auto-closed.
8. **URL hygiene:** Direct canonical HTTPS URL only — no redirects, no UTM/ref/affiliate params, no URL shorteners, and no trailing `/`.
9. **No duplicates:** Case-insensitive `grep` against `README.md` before adding.

## Content & Section Rules

- **In scope:** Cloud storage providers for individuals and family (`Cloud + Workspace`, `Cloud`, `Media`), S3-compatible object storage (`S3`), and self-hosted cloud storage (`Self-hosted`).
- **Out of scope:** Generic VPS/web hosts without a storage product, enterprise-only sales-contact storage, waitlist-only services, or dead sites.
- **Pricing & sorting:** Paid cloud/S3 entries must show clear minimal annual pricing (`$/y` or `$/yr`) matching the live pricing page, sorted ascending by price within the section. Self-hosted open-source storage does not require paid plans.
- **Language & self-serve:** Site must have an English version, public pricing page, and self-serve signup.
