// @ts-check
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

/**
 * Downloads the Markdown files of the PR head into `PR_DIR` for linting.
 *
 * Fork code must not be checked out in a `pull_request_target` workflow (and
 * actions/checkout refuses to), so only the text of regular Markdown files is
 * read through the API. No git repository, config, script, symlink or
 * executable from the PR ever reaches the runner.
 *
 * @param {import('@actions/github-script').AsyncFunctionArguments} AsyncFunctionArguments
 */
export default async function prMarkdown({ github, core, context }) {
  const pr = context.payload.pull_request;
  const { PR_DIR } = process.env;
  if (!pr || !PR_DIR) {
    throw new Error(
      "The workflow was configured incorrectly. Please check workflow"
    );
  }

  const root = path.resolve(PR_DIR);
  await mkdir(root, { recursive: true });

  // Pinned to the commit of this event, which is also the one LGTM reviews
  const { data: tree } = await github.rest.git.getTree({
    owner: context.repo.owner,
    repo: context.repo.repo,
    tree_sha: pr.head.sha,
    recursive: "true",
  });
  if (tree.truncated) {
    throw new Error("The PR has too many files to be linted");
  }

  const files = tree.tree.filter(
    (item) =>
      item.type === "blob" &&
      item.mode !== "120000" && // symlink
      /\.(md|markdown)$/i.test(item.path)
  );

  for (const file of files) {
    const target = path.resolve(root, file.path);
    if (!target.startsWith(root + path.sep)) {
      throw new Error(`Unsafe path in the PR: ${JSON.stringify(file.path)}`);
    }

    const { data: blob } = await github.rest.git.getBlob({
      owner: context.repo.owner,
      repo: context.repo.repo,
      file_sha: file.sha,
    });
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, Buffer.from(blob.content, "base64"));
  }

  core.info(`Downloaded ${files.length} Markdown file(s) of ${pr.head.sha}`);
}
