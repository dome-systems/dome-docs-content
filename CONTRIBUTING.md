# Contributing public documentation

To fix a page, select **Edit page** on it and open a pull request. To report a
problem or ask for something new, [open an issue](https://github.com/dome-systems/dome-docs-content/issues/new/choose).

This repository contains only documentation that is ready to be public. Keep
changes focused on released behavior, and include the MDX, public assets, and
navigation metadata needed to render the page.

Do not add secrets, customer data, internal review discussion, release plans,
or unreleased functionality. Draft and review-stage material belongs in
`dome-docs-content-private` until an approved promotion PR copies the selected
files here.

Run `npm run check` before opening a pull request. The portal build pins
the reviewed commit, so a merged public-content PR is the auditable record of
what becomes public.

## Preview deployments

Pull requests from branches in this repository receive a docs-only Vercel
preview automatically. For a pull request from a fork, a maintainer must add
the `approved-preview` label before a preview is deployed. Remove and re-add
the label after each new fork commit to approve its updated deployment.
