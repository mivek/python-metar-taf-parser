// This Python package publishes through semantic-release-pypi. The explicit
// release configuration does not load @semantic-release/npm, but
// semantic-release installs it as a default dependency. This local replacement
// avoids installing its bundled npm CLI and vulnerable dependency tree.
export const verifyConditions = async () => {
  throw new Error(
    "@semantic-release/npm is disabled; publish this Python package with semantic-release-pypi",
  );
};
