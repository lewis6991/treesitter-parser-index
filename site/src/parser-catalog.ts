import type { ParserRelease } from './types.js';

export const PARSER_RELEASES: ParserRelease[] = [
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-maebrooks-gren",
    "language": "MaeBrooks/gren",
    "lastUpdated": "2026-03-31",
    "name": "MaeBrooksGren",
    "owners": [
      "gren-lang"
    ],
    "package": "github.com/gren-lang/tree-sitter-gren",
    "sourceCommit": "cecd8ce9b18f1803d37682f33b6224978fd04d31",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 2.0.0.",
    "upstreamSemver": "2.0.0",
    "version": "git-cecd8ce"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "so",
        "kind": "release-asset",
        "name": "abl.so"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-abl.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-abl",
    "language": "abl",
    "lastUpdated": "2026-12-30",
    "name": "ABL",
    "owners": [
      "usagi-coffee"
    ],
    "package": "github.com/usagi-coffee/tree-sitter-abl",
    "sourceCommit": "8ac2cbdd9e255442de0c84087b2df9bc865f2767",
    "summary": "Real parser repo snapshot. highlights, tags queries. Latest release tag 0.0.54.",
    "upstreamSemver": "0.0.54",
    "version": "git-8ac2cbd"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-ada",
    "language": "ada",
    "lastUpdated": "2026-10-28",
    "name": "Ada",
    "owners": [
      "briot"
    ],
    "package": "github.com/briot/tree-sitter-ada",
    "sourceCommit": "b1d2035a83c43c0c66bf249ef8188ddfd12b9ca0",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-b1d2035"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-adl",
    "language": "adl",
    "lastUpdated": "2024-04-03",
    "name": "Adl",
    "owners": [
      "adl-lang"
    ],
    "package": "github.com/adl-lang/tree-sitter-adl",
    "sourceCommit": "2787d04beadfbe154d3f2da6e98dc45a1b134bbf",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-2787d04"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-agda.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-agda",
    "language": "agda",
    "lastUpdated": "2025-08-30",
    "name": "Agda",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-agda",
    "sourceCommit": "e8d47a6987effe34d5595baf321d82d3519a8527",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 1.3.3. Official tree-sitter repository.",
    "upstreamSemver": "1.3.3",
    "version": "git-e8d47a6"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "dll",
        "kind": "release-asset",
        "name": "tree-sitter-al.dll"
      },
      {
        "format": "dylib",
        "kind": "release-asset",
        "name": "tree-sitter-al.dylib"
      },
      {
        "format": "so",
        "kind": "release-asset",
        "name": "tree-sitter-al.so"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-al.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "locals",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-al",
    "language": "al",
    "lastUpdated": "2026-12-28",
    "name": "AL",
    "owners": [
      "SShadowS"
    ],
    "package": "github.com/SShadowS/tree-sitter-al",
    "sourceCommit": "8abd83e3ef3ab18e73a084fd00ca3496a571b5ce",
    "summary": "Real parser repo snapshot. highlights, locals, tags queries. Latest release tag 5.4.0.",
    "upstreamSemver": "5.4.0",
    "version": "git-8abd83e"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-alloy",
    "language": "alloy",
    "lastUpdated": "2025-11-29",
    "name": "Alloy",
    "owners": [
      "mattsre"
    ],
    "package": "github.com/mattsre/tree-sitter-alloy",
    "sourceCommit": "58d462b1cdb077682b130caa324f3822aeb00b8e",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-58d462b"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-amber",
    "language": "amber",
    "lastUpdated": "2025-11-26",
    "name": "Amber",
    "owners": [
      "amber-lang"
    ],
    "package": "github.com/amber-lang/tree-sitter-amber",
    "sourceCommit": "107c6d4a420fb0c5962b62ebd9347b7eb0015957",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-107c6d4"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "folds": [
        "queries/folds.scm"
      ],
      "highlights": [
        "queries/highlights.scm"
      ],
      "indents": [
        "queries/indents.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ]
    },
    "bundledQueryEditors": [
      "neovim"
    ],
    "bundledQueryKinds": [
      "folds",
      "highlights",
      "indents",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-angular",
    "language": "angular",
    "lastUpdated": "2026-05-15",
    "name": "Angular",
    "owners": [
      "dlvandenberg"
    ],
    "package": "github.com/dlvandenberg/tree-sitter-angular",
    "sourceCommit": "38a8014ed5452cd6b7cf1399c00177a1f5374256",
    "summary": "Real parser repo snapshot. folds, highlights, indents, injections queries. Latest release tag 0.9.2.",
    "upstreamSemver": "0.9.2",
    "version": "git-38a8014"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "apex/queries/highlights.scm",
        "sosl/queries/highlights.scm",
        "soql/queries/highlights.scm"
      ],
      "tags": [
        "apex/queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-apex",
    "language": "apex",
    "lastUpdated": "2026-11-27",
    "name": "apex",
    "owners": [
      "aheber"
    ],
    "package": "github.com/aheber/tree-sitter-sfapex",
    "sourceCommit": "06b8d2dc9258066df4139592c876bf5c37ce9fe5",
    "summary": "Real parser repo snapshot. highlights, tags queries. Latest release tag 3.0.2. Grammar path apex.",
    "upstreamSemver": "3.0.2",
    "version": "git-06b8d2d"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-arduino.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-arduino",
    "language": "arduino",
    "lastUpdated": "2026-12-28",
    "name": "Arduino",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-arduino",
    "sourceCommit": "61f0cd47a108c3509603e8845df8952e72f41264",
    "summary": "Real parser repo snapshot. highlights, tags queries. Latest release tag 0.24.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.24.0",
    "version": "git-61f0cd4"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/asm/highlights.scm"
      ],
      "injections": [
        "queries/asm/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-asm",
    "language": "asm",
    "lastUpdated": "2025-11-08",
    "name": "Asm",
    "owners": [
      "RubixDev"
    ],
    "package": "github.com/RubixDev/tree-sitter-asm",
    "sourceCommit": "839741fef4dab5128952334624905c82b40c7133",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-839741f"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-astro",
    "language": "astro",
    "lastUpdated": "2022-09-13",
    "name": "Astro",
    "owners": [
      "virchau13"
    ],
    "package": "github.com/virchau13/tree-sitter-astro",
    "sourceCommit": "947e93089e60c66e681eba22283f4037841451e7",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-947e930"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-authzed",
    "language": "authzed",
    "lastUpdated": "2025-09-11",
    "name": "Authzed",
    "owners": [
      "mleonidas"
    ],
    "package": "github.com/mleonidas/tree-sitter-authzed",
    "sourceCommit": "83e5c26a8687eb4688fe91d690c735cc3d21ad81",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-83e5c26"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-beaglefoot-awk-awk",
    "language": "awk",
    "lastUpdated": "2024-11-02",
    "name": "Awk",
    "owners": [
      "Beaglefoot"
    ],
    "package": "github.com/Beaglefoot/tree-sitter-awk",
    "sourceCommit": "34bbdc7cce8e803096f47b625979e34c1be38127",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-34bbdc7"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-awk.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-konomanoasa-awk-awk",
    "language": "awk",
    "lastUpdated": "2027-01-01",
    "name": "Awk",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-awk",
    "sourceCommit": "5f569c656fc2219262cbb13e897f0ef96fa02e13",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.21.2.",
    "upstreamSemver": "0.21.2",
    "version": "git-5f569c6"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-bash.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-konomanoasa-bash-bash",
    "language": "bash",
    "lastUpdated": "2027-01-01",
    "name": "Bash",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-bash",
    "sourceCommit": "721cec852205e74fabbbc39dd1effc7bfd29367a",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.17.2.",
    "upstreamSemver": "0.17.2",
    "version": "git-721cec8"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-bash.wasm"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-tree-sitter-bash-bash",
    "language": "bash",
    "lastUpdated": "2025-12-02",
    "name": "Bash",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-bash",
    "sourceCommit": "a06c2e4415e9bc0346c6b86d401879ffb44058f7",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.25.1. Official tree-sitter repository.",
    "upstreamSemver": "0.25.1",
    "version": "git-a06c2e4"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-basic",
    "language": "basic",
    "lastUpdated": "2025-11-11",
    "name": "Basic",
    "owners": [
      "Ra77a3l3-jar"
    ],
    "package": "github.com/Ra77a3l3-jar/tree-sitter-basic",
    "sourceCommit": "a98449c11d6c688b54c1ca132148a62d7e586a2a",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-a98449c"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-bass",
    "language": "bass",
    "lastUpdated": "2022-09-17",
    "name": "Bass",
    "owners": [
      "vito"
    ],
    "package": "github.com/vito/tree-sitter-bass",
    "sourceCommit": "501133e260d768ed4e1fd7374912ed5c86d6fd90",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-501133e"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-batch",
    "language": "batch",
    "lastUpdated": "2026-12-14",
    "name": "Batch",
    "owners": [
      "wharflab"
    ],
    "package": "github.com/wharflab/tree-sitter-batch",
    "sourceCommit": "5bfccb9ec37b510ff930ee5c02d716d71f70b44f",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.11.1.",
    "upstreamSemver": "0.11.1",
    "version": "git-5bfccb9"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-beancount.wasm"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-polarmutex-beancount-beancount",
    "language": "beancount",
    "lastUpdated": "2026-11-13",
    "name": "Beancount",
    "owners": [
      "polarmutex"
    ],
    "package": "github.com/polarmutex/tree-sitter-beancount",
    "sourceCommit": "97e38a1f9a20ec3d34ea9381bb45f2ba988c0de0",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 2.5.1.",
    "upstreamSemver": "2.5.1",
    "version": "git-97e38a1"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-beancount.wasm"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-yagebu-beancount-beancount",
    "language": "beancount",
    "lastUpdated": "2026-10-28",
    "name": "Beancount",
    "owners": [
      "yagebu"
    ],
    "package": "github.com/yagebu/tree-sitter-beancount",
    "sourceCommit": "d4ad8ac4e9bae667d54ea68c863654b417f96701",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.0.4.",
    "upstreamSemver": "0.0.4",
    "version": "git-d4ad8ac"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-nvimtex-bibtex-bibtex",
    "language": "bibtex",
    "lastUpdated": "2026-12-30",
    "name": "Bibtex",
    "owners": [
      "NvimTeX"
    ],
    "package": "github.com/NvimTeX/tree-sitter-bibtex",
    "sourceCommit": "cd1821a85065d19c8511a19792ba7de034747fe7",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-cd1821a"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-latex-lsp-bibtex-bibtex",
    "language": "bibtex",
    "lastUpdated": "2025-04-19",
    "name": "Bibtex",
    "owners": [
      "latex-lsp"
    ],
    "package": "github.com/latex-lsp/tree-sitter-bibtex",
    "sourceCommit": "8d04ed27b3bc7929f14b7df9236797dab9f3fa66",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-8d04ed2"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-bicep.wasm"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-bicep",
    "language": "bicep",
    "lastUpdated": "2026-12-28",
    "name": "Bicep",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-bicep",
    "sourceCommit": "77ee75bdaee080f3622251ca172aba223aeab8bd",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 1.1.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "1.1.0",
    "version": "git-77ee75b"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-bitbake",
    "language": "bitbake",
    "lastUpdated": "2026-12-28",
    "name": "BitBake",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-bitbake",
    "sourceCommit": "c5db6f3f34a237665ae5fe307055434cfb7c0e0d",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 1.1.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "1.1.0",
    "version": "git-c5db6f3"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-blade",
    "language": "blade",
    "lastUpdated": "2026-08-31",
    "name": "Blade",
    "owners": [
      "EmranMR"
    ],
    "package": "github.com/EmranMR/tree-sitter-blade",
    "sourceCommit": "b5291d1ba207a8ebb8383b2ecb8a8a6535210a50",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 0.12.3.",
    "upstreamSemver": "0.12.3",
    "version": "git-b5291d1"
  },
  {
    "abi": null,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-blueprint",
    "language": "blueprint",
    "lastUpdated": null,
    "name": "Blueprint",
    "owners": [
      "gabmus"
    ],
    "package": "gitlab.com/gabmus/tree-sitter-blueprint",
    "sourceCommit": "355ef84ef8a958ac822117b652cf4d49bac16c79",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-355ef84"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-blyx",
    "language": "blyx",
    "lastUpdated": "2026-12-14",
    "name": "Blyx",
    "owners": [
      "Blyx-Programming-Language"
    ],
    "package": "github.com/Blyx-Programming-Language/tree-sitter-blyx",
    "sourceCommit": "1ce890f44bcfb7dc75720a56749426187d230a1c",
    "summary": "Real parser repo snapshot. highlights, tags queries. Latest release tag 0.2.1.",
    "upstreamSemver": "0.2.1",
    "version": "git-1ce890f"
  },
  {
    "abi": null,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-boogie",
    "language": "boogie",
    "lastUpdated": "2026-08-21",
    "name": "Boogie",
    "owners": [
      "katrinafyi"
    ],
    "package": "github.com/katrinafyi/tree-sitter-boogie",
    "sourceCommit": "2582a673e14f82b94f7dfd069e67048f04b55fed",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-2582a67"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-bp",
    "language": "bp",
    "lastUpdated": "2026-11-06",
    "name": "Bp",
    "owners": [
      "ambroisie"
    ],
    "package": "github.com/ambroisie/tree-sitter-bp",
    "sourceCommit": "7fcdf705e70651ac4e767a88a6977f639ecad73a",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.8.0.",
    "upstreamSemver": "0.8.0",
    "version": "git-7fcdf70"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-bpftrace.wasm"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-bpftrace",
    "language": "bpftrace",
    "lastUpdated": "2026-12-31",
    "name": "Bpftrace",
    "owners": [
      "sgruszka"
    ],
    "package": "github.com/sgruszka/tree-sitter-bpftrace",
    "sourceCommit": "b436bd7debd4077dbe40b67d898f59070fef09e9",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.6.2.",
    "upstreamSemver": "0.6.2",
    "version": "git-b436bd7"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-brightscript",
    "language": "brightscript",
    "lastUpdated": "2026-08-13",
    "name": "Brightscript",
    "owners": [
      "ajdelcimmuto"
    ],
    "package": "github.com/ajdelcimmuto/tree-sitter-brightscript",
    "sourceCommit": "0c534d56bb04778d0a3510bed5e720d1fe15cb76",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-0c534d5"
  },
  {
    "id": "parser-konomanoasa-c-c",
    "name": "C",
    "language": "c",
    "package": "github.com/konomanoasa/tree-sitter-c",
    "version": "git-0f6148e",
    "sourceCommit": "0f6148e2d75cbab74d63711e69e5179b15feb267",
    "lastUpdated": "2027-01-02",
    "upstreamSemver": "0.12.0",
    "abi": 15,
    "owners": [
      "konomanoasa"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "artifacts": [
      {
        "kind": "source-archive",
        "format": "tar.gz"
      },
      {
        "kind": "release-asset",
        "format": "wasm",
        "name": "tree-sitter-c.wasm"
      }
    ],
    "bundledQueryKinds": [
      "highlights"
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.12.0."
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-c.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [
      "neovim"
    ],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-tree-sitter-grammars-c-c",
    "language": "c",
    "lastUpdated": "2026-12-28",
    "name": "C",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-c",
    "sourceCommit": "878f846c4643d56b4095adb1c28710c93e13b595",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.24.3. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.24.3",
    "version": "git-878f846"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-c.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-tree-sitter-c-c",
    "language": "c",
    "lastUpdated": "2026-12-23",
    "name": "C",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-c",
    "sourceCommit": "d15369af3cb6031badc69eb02c809f5894bd6234",
    "summary": "Real parser repo snapshot. highlights, tags queries. Latest release tag 0.24.2. Official tree-sitter repository.",
    "upstreamSemver": "0.24.2",
    "version": "git-d15369a"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-c_sharp.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-c-sharp",
    "language": "c-sharp",
    "lastUpdated": "2026-12-31",
    "name": "CSharp",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-c-sharp",
    "sourceCommit": "6996b92739cc3e9014476f05771b9f1363d93d16",
    "summary": "Real parser repo snapshot. highlights, injections, locals, tags queries. Latest release tag 0.25.2. Official tree-sitter repository.",
    "upstreamSemver": "0.25.2",
    "version": "git-6996b92"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-c3.wasm"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-c3",
    "language": "c3",
    "lastUpdated": "2026-12-19",
    "name": "C3",
    "owners": [
      "c3lang"
    ],
    "package": "github.com/c3lang/tree-sitter-c3",
    "sourceCommit": "c2545c2817e5c43a2caf1a7c455ce86737eb3959",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.13.2.",
    "upstreamSemver": "0.13.2",
    "version": "git-c2545c2"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-caddy",
    "language": "caddy",
    "lastUpdated": "2026-08-30",
    "name": "Caddy",
    "owners": [
      "opa-oz"
    ],
    "package": "github.com/opa-oz/tree-sitter-caddy",
    "sourceCommit": "2b0dd9066900568a3d6b33dc51d2e271cb48bd92",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-2b0dd90"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-caddyfile",
    "language": "caddyfile",
    "lastUpdated": "2026-06-29",
    "name": "Caddyfile",
    "owners": [
      "caddyserver"
    ],
    "package": "github.com/caddyserver/tree-sitter-caddyfile",
    "sourceCommit": "15437433b7deec0f0431fb4a5bedb64ecae01513",
    "summary": "Pinned in Helix. highlights, injections, locals queries.",
    "upstreamSemver": null,
    "version": "git-1543743"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-starkware-libs-cairo-cairo",
    "language": "cairo",
    "lastUpdated": "2025-01-27",
    "name": "Cairo",
    "owners": [
      "starkware-libs"
    ],
    "package": "github.com/starkware-libs/tree-sitter-cairo",
    "sourceCommit": "4c6a25680546761b80a710ead1dd34e76c203125",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-4c6a256"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [
      "neovim"
    ],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-tree-sitter-grammars-cairo-cairo",
    "language": "cairo",
    "lastUpdated": "2026-12-28",
    "name": "Cairo",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-cairo",
    "sourceCommit": "44353aae5424b6d2d9e4bd453c82ab9ef884ad9e",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 1.0.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "1.0.0",
    "version": "git-44353aa"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-capnp",
    "language": "capnp",
    "lastUpdated": "2026-12-28",
    "name": "Capnp",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-capnp",
    "sourceCommit": "a9236e530b502cdc417a98d21fe15760647ff57a",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 1.5.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "1.5.0",
    "version": "git-a9236e5"
  },
  {
    "id": "parser-carve",
    "name": "Carve",
    "language": "carve",
    "package": "github.com/markup-carve/tree-sitter-carve",
    "version": "git-b034090",
    "sourceCommit": "b034090ec062d29db1e47855f6b984960687b88f",
    "lastUpdated": "2027-01-02",
    "upstreamSemver": "0.2.3",
    "abi": 14,
    "owners": [
      "markup-carve"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "artifacts": [
      {
        "kind": "source-archive",
        "format": "tar.gz"
      },
      {
        "kind": "release-asset",
        "format": "wasm",
        "name": "tree-sitter-carve.wasm"
      }
    ],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "summary": "Real parser repo snapshot. highlights, tags queries. Latest release tag 0.2.3."
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-cel",
    "language": "cel",
    "lastUpdated": "2026-03-04",
    "name": "CEL",
    "owners": [
      "bufbuild"
    ],
    "package": "github.com/bufbuild/tree-sitter-cel",
    "sourceCommit": "fd2e8efaa07e71e46dcc1d5c4c85556a742d8c36",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 0.0.1.",
    "upstreamSemver": "0.0.1",
    "version": "git-fd2e8ef"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-cfengine.wasm"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-cfengine",
    "language": "cfengine",
    "lastUpdated": "2026-12-07",
    "name": "CFEngine",
    "owners": [
      "olehermanse"
    ],
    "package": "github.com/olehermanse/tree-sitter-cfengine",
    "sourceCommit": "658e816515ea8e91e19f1615e27e0ba72aa64c16",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 1.1.12.",
    "upstreamSemver": "1.1.12",
    "version": "git-658e816"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "cfml/queries/highlights.scm"
      ],
      "indents": [
        "cfml/queries/indents.scm"
      ],
      "injections": [
        "cfml/queries/injections.scm"
      ],
      "tags": [
        "cfml/queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "indents",
      "injections",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-cfml",
    "language": "cfml",
    "lastUpdated": "2026-12-03",
    "name": "Cfml",
    "owners": [
      "cfmleditor"
    ],
    "package": "github.com/cfmleditor/tree-sitter-cfml",
    "sourceCommit": "eed57a84e07ed17d804aece79dea871dc74c345a",
    "summary": "Real parser repo snapshot. highlights, indents, injections, tags queries. Latest release tag 0.26.47. Grammar path cfml.",
    "upstreamSemver": "0.26.47",
    "version": "git-eed57a8"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "cfquery/queries/highlights.scm"
      ],
      "tags": [
        "cfquery/queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-cfquery",
    "language": "cfquery",
    "lastUpdated": "2026-12-03",
    "name": "Cfquery",
    "owners": [
      "cfmleditor"
    ],
    "package": "github.com/cfmleditor/tree-sitter-cfml",
    "sourceCommit": "eed57a84e07ed17d804aece79dea871dc74c345a",
    "summary": "Real parser repo snapshot. highlights, tags queries. Latest release tag 0.26.47. Grammar path cfquery.",
    "upstreamSemver": "0.26.47",
    "version": "git-eed57a8"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "cfscript/queries/highlights.scm"
      ],
      "tags": [
        "cfscript/queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-cfscript",
    "language": "cfscript",
    "lastUpdated": "2026-12-03",
    "name": "Cfscript",
    "owners": [
      "cfmleditor"
    ],
    "package": "github.com/cfmleditor/tree-sitter-cfml",
    "sourceCommit": "eed57a84e07ed17d804aece79dea871dc74c345a",
    "summary": "Real parser repo snapshot. highlights, tags queries. Latest release tag 0.26.47. Grammar path cfscript.",
    "upstreamSemver": "0.26.47",
    "version": "git-eed57a8"
  },
  {
    "abi": null,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-cgsql",
    "language": "cgsql",
    "lastUpdated": "2025-03-09",
    "name": "CGSQL",
    "owners": [
      "ricomariani"
    ],
    "package": "github.com/ricomariani/tree-sitter-cgsql",
    "sourceCommit": "a52fd004e5977b886b931a54b1bdcbd91101d862",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-a52fd00"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-chatito.wasm"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-chatl.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-chatito",
    "language": "chatito",
    "lastUpdated": "2026-12-28",
    "name": "Chatito",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-chatito",
    "sourceCommit": "39cd55e87610010871db30e4bdad2cf312d858bd",
    "summary": "Real parser repo snapshot. highlights, tags queries. Latest release tag 0.5.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.5.0",
    "version": "git-39cd55e"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-chatito.wasm"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-chatl.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "extensions/chatl/queries/highlights.scm"
      ],
      "tags": [
        "extensions/chatl/queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-chatl",
    "language": "chatl",
    "lastUpdated": "2026-12-28",
    "name": "Chatl",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-chatito",
    "sourceCommit": "39cd55e87610010871db30e4bdad2cf312d858bd",
    "summary": "Real parser repo snapshot. highlights, tags queries. Latest release tag 0.5.0. Maintained in tree-sitter-grammars. Grammar path extensions/chatl.",
    "upstreamSemver": "0.5.0",
    "version": "git-39cd55e"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-chuck",
    "language": "chuck",
    "lastUpdated": "2026-03-28",
    "name": "Chuck",
    "owners": [
      "tymbalodeon"
    ],
    "package": "github.com/tymbalodeon/tree-sitter-chuck",
    "sourceCommit": "68fb7bdba480915d87177feaa5593a666c0bb602",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-68fb7bd"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-circom",
    "language": "circom",
    "lastUpdated": "2024-09-09",
    "name": "Circom",
    "owners": [
      "Decurity"
    ],
    "package": "github.com/Decurity/tree-sitter-circom",
    "sourceCommit": "02150524228b1e6afef96949f2d6b7cc0aaf999e",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-0215052"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-clarity",
    "language": "clarity",
    "lastUpdated": "2026-03-13",
    "name": "Clarity",
    "owners": [
      "xlittlerag"
    ],
    "package": "github.com/xlittlerag/tree-sitter-clarity",
    "sourceCommit": "1436da3946359fcd7ac2d81917aaa78ef1e01755",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-1436da3"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-clean",
    "language": "clean",
    "lastUpdated": "2026-09-30",
    "name": "Clean",
    "owners": [
      "ishaq2321"
    ],
    "package": "github.com/ishaq2321/tree-sitter-clean",
    "sourceCommit": "7dfe6d12b5cba14b64c4358558c1d409a9a4f434",
    "summary": "Real parser repo snapshot. highlights, tags queries. Latest release tag 1.2.8.",
    "upstreamSemver": "1.2.8",
    "version": "git-7dfe6d1"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-clojure",
    "language": "clojure",
    "lastUpdated": "2025-08-26",
    "name": "Clojure",
    "owners": [
      "clj-commons"
    ],
    "package": "github.com/clj-commons/tree-sitter-clojure",
    "sourceCommit": "e43eff80d17cf34852dcd92ca5e6986d23a7040f",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-e43eff8"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-clojure-orchard",
    "language": "clojure_orchard",
    "lastUpdated": "2026-10-29",
    "name": "ClojureOrchard",
    "owners": [
      "grammar-orchard"
    ],
    "package": "github.com/grammar-orchard/tree-sitter-clojure-orchard",
    "sourceCommit": "3b5a6dbb33cf22f1b219fc4140b48f5b1d921bfe",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.2.9.",
    "upstreamSemver": "0.2.9",
    "version": "git-3b5a6db"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-cmake.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-konomanoasa-cmake-cmake",
    "language": "cmake",
    "lastUpdated": "2027-01-01",
    "name": "Cmake",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-cmake",
    "sourceCommit": "a8acb445f53f4a938c44a81072c2156dd84e8e5b",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.7.2.",
    "upstreamSemver": "0.7.2",
    "version": "git-a8acb44"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [
      "neovim"
    ],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-uyha-cmake-cmake",
    "language": "cmake",
    "lastUpdated": "2027-01-01",
    "name": "Cmake",
    "owners": [
      "uyha"
    ],
    "package": "github.com/uyha/tree-sitter-cmake",
    "sourceCommit": "9581ae9e2a9424e037937c1cbc2b8c7141073815",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.7.8.",
    "upstreamSemver": "0.7.8",
    "version": "git-9581ae9"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-stsewd-comment-comment",
    "language": "comment",
    "lastUpdated": "2025-12-16",
    "name": "Comment",
    "owners": [
      "stsewd"
    ],
    "package": "github.com/stsewd/tree-sitter-comment",
    "sourceCommit": "66272d2b6c73fb61157541b69dd0a7ce7b42a5ad",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.3.0.",
    "upstreamSemver": "0.3.0",
    "version": "git-66272d2"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-tree-sitter-grammars-comment-comment",
    "language": "comment",
    "lastUpdated": "2026-12-28",
    "name": "Comment",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-comment",
    "sourceCommit": "4cc62e0581a5801917c9c90159e709c980a52858",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.3.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.3.0",
    "version": "git-4cc62e0"
  },
  {
    "abi": null,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-commonlisp",
    "language": "commonlisp",
    "lastUpdated": "2026-12-30",
    "name": "CommonLisp",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-commonlisp",
    "sourceCommit": "78bc7494c66c03b2f394758231b4afdda2199ccd",
    "summary": "Real parser repo snapshot. highlights, tags queries. Latest release tag 0.4.1. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.4.1",
    "version": "git-78bc749"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-concerto",
    "language": "concerto",
    "lastUpdated": "2026-03-19",
    "name": "Concerto",
    "owners": [
      "accordproject"
    ],
    "package": "github.com/accordproject/concerto-tree-sitter",
    "sourceCommit": "920ba23ea93af56b19dfc38fcddf80b3ddc62685",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-920ba23"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-confetti",
    "language": "confetti",
    "lastUpdated": "2026-12-05",
    "name": "Confetti",
    "owners": [
      "unclechu"
    ],
    "package": "github.com/unclechu/tree-sitter-confetti",
    "sourceCommit": "ae3059ced17cff4d42c10a024da254203689456f",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-ae3059c"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-containerfile",
    "language": "containerfile",
    "lastUpdated": "2026-07-22",
    "name": "Containerfile",
    "owners": [
      "wharflab"
    ],
    "package": "github.com/wharflab/tree-sitter-containerfile",
    "sourceCommit": "49ad7af2aefffc5ac226995a8bea754f06ef7901",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 0.9.2.",
    "upstreamSemver": "0.9.2",
    "version": "git-49ad7af"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-cooklang",
    "language": "cooklang",
    "lastUpdated": "2024-05-03",
    "name": "Cooklang",
    "owners": [
      "addcninblue"
    ],
    "package": "github.com/addcninblue/tree-sitter-cooklang",
    "sourceCommit": "4ebe237c1cf64cf3826fc249e9ec0988fe07e58e",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-4ebe237"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-corn",
    "language": "corn",
    "lastUpdated": "2024-06-16",
    "name": "Corn",
    "owners": [
      "corn-config"
    ],
    "package": "github.com/corn-config/tree-sitter-corn",
    "sourceCommit": "464654742cbfd3a3de560aba120998f1d5dfa844",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-4646547"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-corpus.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-corpus",
    "language": "corpus",
    "lastUpdated": "2027-01-01",
    "name": "Corpus",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-corpus",
    "sourceCommit": "e764fde5a88a8fb74d3466f2ea0ab11dfd4a045e",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.6.0.",
    "upstreamSemver": "0.6.0",
    "version": "git-e764fde"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-fvacek-cpon-cpon",
    "language": "cpon",
    "lastUpdated": "2022-06-01",
    "name": "Cpon",
    "owners": [
      "fvacek"
    ],
    "package": "github.com/fvacek/tree-sitter-cpon",
    "sourceCommit": "0d01fcdae5a53191df5b1349f9bce053833270e7",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-0d01fcd"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-tree-sitter-grammars-cpon-cpon",
    "language": "cpon",
    "lastUpdated": "2026-12-28",
    "name": "CPON",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-cpon",
    "sourceCommit": "7e33868517039c00a8f0bb3821838b7714e75b78",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 1.0.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "1.0.0",
    "version": "git-7e33868"
  },
  {
    "id": "parser-konomanoasa-cpp-cpp",
    "name": "Cpp",
    "language": "cpp",
    "package": "github.com/konomanoasa/tree-sitter-cpp",
    "version": "git-1c462a4",
    "sourceCommit": "1c462a4de31fe38e6ef8ab3c03178b789a69675e",
    "lastUpdated": "2027-01-02",
    "upstreamSemver": "0.5.0",
    "abi": 15,
    "owners": [
      "konomanoasa"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "artifacts": [
      {
        "kind": "source-archive",
        "format": "tar.gz"
      },
      {
        "kind": "release-asset",
        "format": "wasm",
        "name": "tree-sitter-cpp.wasm"
      }
    ],
    "bundledQueryKinds": [
      "highlights"
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.5.0."
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-cpp.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-tree-sitter-cpp-cpp",
    "language": "cpp",
    "lastUpdated": "2026-12-23",
    "name": "CPP",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-cpp",
    "sourceCommit": "70095df84e82f9d022ed884aaf6d002dca0cc11d",
    "summary": "Real parser repo snapshot. highlights, injections, tags queries. Latest release tag 0.23.4. Official tree-sitter repository.",
    "upstreamSemver": "0.23.4",
    "version": "git-70095df"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-crystal-lang-tools-crystal-crystal",
    "language": "crystal",
    "lastUpdated": "2025-10-12",
    "name": "Crystal",
    "owners": [
      "crystal-lang-tools"
    ],
    "package": "github.com/crystal-lang-tools/tree-sitter-crystal",
    "sourceCommit": "50ca9e6fcfb16a2cbcad59203cfd8ad650e25c49",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-50ca9e6"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-keidax-crystal-crystal",
    "language": "crystal",
    "lastUpdated": "2024-12-23",
    "name": "Crystal",
    "owners": [
      "keidax"
    ],
    "package": "github.com/keidax/tree-sitter-crystal",
    "sourceCommit": "51ad1411de9414b4600227553bb70953c352a627",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.0.1.",
    "upstreamSemver": "0.0.1",
    "version": "git-51ad141"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-css.wasm"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-inline-css.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-konomanoasa-css-css",
    "language": "css",
    "lastUpdated": "2027-01-01",
    "name": "Css",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-css",
    "sourceCommit": "df3e3e3e08de677488d8fc30702da8d54a50031f",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.8.1.",
    "upstreamSemver": "0.8.1",
    "version": "git-df3e3e3"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-css.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-tree-sitter-css-css",
    "language": "css",
    "lastUpdated": "2025-09-28",
    "name": "CSS",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-css",
    "sourceCommit": "dda5cfc5722c429eaba1c910ca32c2c0c5bb1a3f",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.25.0. Official tree-sitter repository.",
    "upstreamSemver": "0.25.0",
    "version": "git-dda5cfc"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-css-orchard",
    "language": "css_orchard",
    "lastUpdated": "2026-10-29",
    "name": "CssOrchard",
    "owners": [
      "grammar-orchard"
    ],
    "package": "github.com/grammar-orchard/tree-sitter-css-orchard",
    "sourceCommit": "a1a05bdbd7ca374574008d353df91511692d9e3c",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.1.4.",
    "upstreamSemver": "0.1.4",
    "version": "git-a1a05bd"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-cst.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-cst",
    "language": "cst",
    "lastUpdated": "2026-12-30",
    "name": "CST",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-cst",
    "sourceCommit": "7cf90ba553bd22f9ade01d88315798d3daf2e42c",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.2.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.2.0",
    "version": "git-7cf90ba"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-kalmaegi-rainbow-csv-tree-sitter-csv",
    "language": "csv",
    "lastUpdated": "2024-06-21",
    "name": "Csv",
    "owners": [
      "Kalmaegi"
    ],
    "package": "github.com/Kalmaegi/rainbow-csv-tree-sitter",
    "sourceCommit": "d3dbf916446131417e4c2ea9eb8591b23b466d27",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-d3dbf91"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "csv/queries/highlights.scm"
      ],
      "injections": [
        "csv/queries/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-tree-sitter-grammars-csv-csv",
    "language": "csv",
    "lastUpdated": "2026-12-28",
    "name": "Csv",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-csv",
    "sourceCommit": "8a3fa76c436c7774b65318ab3471678637169398",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 1.2.0. Maintained in tree-sitter-grammars. Grammar path csv.",
    "upstreamSemver": "1.2.0",
    "version": "git-8a3fa76"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-cuda.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-cuda",
    "language": "cuda",
    "lastUpdated": "2026-12-28",
    "name": "CUDA",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-cuda",
    "sourceCommit": "9db7556ade0e4ca479fb5399de17f2f2c03746e4",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.21.2. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.21.2",
    "version": "git-9db7556"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-cue",
    "language": "cue",
    "lastUpdated": "2026-10-29",
    "name": "cue",
    "owners": [
      "cue-lang"
    ],
    "package": "github.com/cue-lang/tree-sitter-cue",
    "sourceCommit": "eefee1c1ee76ccf0d7880814155b67c1738d5f89",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.2.0.",
    "upstreamSemver": "0.2.0",
    "version": "git-eefee1c"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-cyberchef",
    "language": "cyberchef",
    "lastUpdated": "2026-03-18",
    "name": "CyberChef",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-cyberchef",
    "sourceCommit": "8bad395b98253324085b4b5227b14d4988f374b7",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.1.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.1.0",
    "version": "git-8bad395"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-cylc",
    "language": "cylc",
    "lastUpdated": "2025-09-08",
    "name": "Cylc",
    "owners": [
      "elliotfontaine"
    ],
    "package": "github.com/elliotfontaine/tree-sitter-cylc",
    "sourceCommit": "6d1d81137112299324b526477ce1db989ab58fb8",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-6d1d811"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-cython",
    "language": "cython",
    "lastUpdated": "2024-12-21",
    "name": "Cython",
    "owners": [
      "b0o"
    ],
    "package": "github.com/b0o/tree-sitter-cython",
    "sourceCommit": "62f44f5e7e41dde03c5f0a05f035e293bcf2bcf8",
    "summary": "Pinned in Helix. highlights, injections, locals, tags queries.",
    "upstreamSemver": null,
    "version": "git-62f44f5"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-d",
    "language": "d",
    "lastUpdated": "2026-05-27",
    "name": "D",
    "owners": [
      "gdamore"
    ],
    "package": "github.com/gdamore/tree-sitter-d",
    "sourceCommit": "8bcb13dbddf16ca44a42f8e98e8cf3d86b2b2e48",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-8bcb13d"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "indents": [
        "queries/indents.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ],
      "textobjects": [
        "queries/textobjects.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "indents",
      "locals",
      "tags",
      "textobjects"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-dafny",
    "language": "dafny",
    "lastUpdated": "2026-06-30",
    "name": "Dafny",
    "owners": [
      "hath995"
    ],
    "package": "github.com/hath995/tree-sitter-dafny",
    "sourceCommit": "8085572ab23ba703a1f5c1cf753136a3508c68a6",
    "summary": "Real parser repo snapshot. highlights, indents, locals, tags, textobjects queries. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-8085572"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-dart",
    "language": "dart",
    "lastUpdated": "2026-10-18",
    "name": "Dart",
    "owners": [
      "UserNobody14"
    ],
    "package": "github.com/UserNobody14/tree-sitter-dart",
    "sourceCommit": "0038280b774b65c1b89ba7fec50624d8baed9fe1",
    "summary": "Real parser repo snapshot. highlights, tags queries. Latest release tag 1.0.0.",
    "upstreamSemver": "1.0.0",
    "version": "git-0038280"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-dart-orchard",
    "language": "dart_orchard",
    "lastUpdated": "2026-10-29",
    "name": "DartOrchard",
    "owners": [
      "grammar-orchard"
    ],
    "package": "github.com/grammar-orchard/tree-sitter-dart-orchard",
    "sourceCommit": "02a645ffa36ca607f64e12eebc32080c3cc4a15e",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.7.1.",
    "upstreamSemver": "0.7.1",
    "version": "git-02a645f"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-dash.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-dash",
    "language": "dash",
    "lastUpdated": "2027-01-01",
    "name": "Dash",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-dash",
    "sourceCommit": "32bf0da338218a1e3f05dc1805fa7fbb3b93cfbf",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.12.1.",
    "upstreamSemver": "0.12.1",
    "version": "git-32bf0da"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-dynamotn-dbml-dbml",
    "language": "dbml",
    "lastUpdated": "2023-11-02",
    "name": "Dbml",
    "owners": [
      "dynamotn"
    ],
    "package": "github.com/dynamotn/tree-sitter-dbml",
    "sourceCommit": "2e2fa5640268c33c3d3f27f7e676f631a9c68fd9",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-2e2fa56"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-gsihaj5-dbml-dbml",
    "language": "dbml",
    "lastUpdated": "2026-01-08",
    "name": "Dbml",
    "owners": [
      "gsihaj5"
    ],
    "package": "github.com/gsihaj5/tree-sitter-dbml",
    "sourceCommit": "1bd1d1e69e5465332faaeb5518799436c939cf14",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 1.0.0.",
    "upstreamSemver": "1.0.0",
    "version": "git-1bd1d1e"
  },
  {
    "abi": null,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-debian",
    "language": "debian",
    "lastUpdated": null,
    "name": "Debian",
    "owners": [
      "MggMuggins"
    ],
    "package": "gitlab.com/MggMuggins/tree-sitter-debian",
    "sourceCommit": "9b3f4b78c45aab8a2f25a5f9e7bbc00995bc3dde",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-9b3f4b7"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-desktop.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/desktop/highlights.scm"
      ],
      "injections": [
        "queries/desktop/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-desktop",
    "language": "desktop",
    "lastUpdated": "2026-10-07",
    "name": "Desktop",
    "owners": [
      "ValdezFOmar"
    ],
    "package": "github.com/ValdezFOmar/tree-sitter-desktop",
    "sourceCommit": "808dcf17dff1f3525ebee141f457b1620747df9a",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 1.1.1.",
    "upstreamSemver": "1.1.1",
    "version": "git-808dcf1"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-devicetree.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-devicetree",
    "language": "devicetree",
    "lastUpdated": "2026-05-02",
    "name": "Devicetree",
    "owners": [
      "joelspadin"
    ],
    "package": "github.com/joelspadin/tree-sitter-devicetree",
    "sourceCommit": "e78bf56f206cb47bee28a217423acb651e076848",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.15.0.",
    "upstreamSemver": "0.15.0",
    "version": "git-e78bf56"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-dhall",
    "language": "dhall",
    "lastUpdated": "2025-04-13",
    "name": "Dhall",
    "owners": [
      "waves"
    ],
    "package": "github.com/waves/tree-sitter-dhall",
    "sourceCommit": "62013259b26ac210d5de1abf64cf1b047ef88000",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 1.0.0.",
    "upstreamSemver": "1.0.0",
    "version": "git-6201325"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-diff.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-diff",
    "language": "diff",
    "lastUpdated": "2026-12-28",
    "name": "Diff",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-diff",
    "sourceCommit": "3f1a49f4033c037654cae6c5826d0d4a447f53cc",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.2.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.2.0",
    "version": "git-3f1a49f"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-disassembly",
    "language": "disassembly",
    "lastUpdated": "2023-12-03",
    "name": "Disassembly",
    "owners": [
      "ColinKennedy"
    ],
    "package": "github.com/ColinKennedy/tree-sitter-disassembly",
    "sourceCommit": "0229c0211dba909c5d45129ac784a3f4d49c243a",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-0229c02"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-djot",
    "language": "djot",
    "lastUpdated": "2026-04-27",
    "name": "Djot",
    "owners": [
      "treeman"
    ],
    "package": "github.com/treeman/tree-sitter-djot",
    "sourceCommit": "759a61896ccb2200a4becec4443e768638a21d58",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 2.0.0.",
    "upstreamSemver": "2.0.0",
    "version": "git-759a618"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-dockerfile",
    "language": "dockerfile",
    "lastUpdated": "2025-01-12",
    "name": "Dockerfile",
    "owners": [
      "camdencheek"
    ],
    "package": "github.com/camdencheek/tree-sitter-dockerfile",
    "sourceCommit": "971acdd908568b4531b0ba28a445bf0bb720aba5",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.2.0.",
    "upstreamSemver": "0.2.0",
    "version": "git-971acdd"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-dot",
    "language": "dot",
    "lastUpdated": "2022-03-11",
    "name": "Dot",
    "owners": [
      "rydesun"
    ],
    "package": "github.com/rydesun/tree-sitter-dot",
    "sourceCommit": "917230743aa10f45a408fea2ddb54bbbf5fbe7b7",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-9172307"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-doxyfile",
    "language": "doxyfile",
    "lastUpdated": "2025-08-14",
    "name": "Doxyfile",
    "owners": [
      "tingerrr"
    ],
    "package": "github.com/tingerrr/tree-sitter-doxyfile",
    "sourceCommit": "18e44c6da639632a4e42264c7193df34be915f34",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-18e44c6"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-doxygen",
    "language": "doxygen",
    "lastUpdated": "2026-12-28",
    "name": "Doxygen",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-doxygen",
    "sourceCommit": "2673dad31b78428e2f3e28fc0ce905792e9016af",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 1.1.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "1.1.0",
    "version": "git-2673dad"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-drools",
    "language": "drools",
    "lastUpdated": "2026-11-04",
    "name": "Drools",
    "owners": [
      "iByteABit256"
    ],
    "package": "github.com/iByteABit256/tree-sitter-drools",
    "sourceCommit": "6571480daaaffc9cb9daada501bbef5b7dd1613d",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.2.0.",
    "upstreamSemver": "0.2.0",
    "version": "git-6571480"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-kmikeeu-dtd-dtd",
    "language": "dtd",
    "lastUpdated": "2023-04-07",
    "name": "Dtd",
    "owners": [
      "KMikeeU"
    ],
    "package": "github.com/KMikeeU/tree-sitter-dtd",
    "sourceCommit": "6116becb02a6b8e9588ef73d300a9ba4622e156f",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-6116bec"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-dtd.wasm"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-xml.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "dtd/queries/dtd/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-tree-sitter-grammars-xml-dtd",
    "language": "dtd",
    "lastUpdated": "2026-12-28",
    "name": "DTD",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-xml",
    "sourceCommit": "e1c7ecca3858f3b014a5ac010eb297dea3d931f7",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.7.0. Maintained in tree-sitter-grammars. Grammar path dtd.",
    "upstreamSemver": "0.7.0",
    "version": "git-e1c7ecc"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-dunstrc",
    "language": "dunstrc",
    "lastUpdated": "2025-05-04",
    "name": "Dunstrc",
    "owners": [
      "rotmh"
    ],
    "package": "github.com/rotmh/tree-sitter-dunstrc",
    "sourceCommit": "9cb9d5cc51cf5e2a47bb2a0e2f2e519ff11c1431",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-9cb9d5c"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-earthfile",
    "language": "earthfile",
    "lastUpdated": "2026-12-25",
    "name": "Earthfile",
    "owners": [
      "glehmann"
    ],
    "package": "github.com/glehmann/tree-sitter-earthfile",
    "sourceCommit": "64ab242bda32567a0107ecce6408eab0f77718fb",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.7.1.",
    "upstreamSemver": "0.7.1",
    "version": "git-64ab242"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-ebnf",
    "language": "ebnf",
    "lastUpdated": "2023-02-06",
    "name": "Ebnf",
    "owners": [
      "RubixDev"
    ],
    "package": "github.com/RubixDev/ebnf",
    "sourceCommit": "8e635b0b723c620774dfb8abf382a7f531894b40",
    "summary": "Pinned in Helix. No bundled query files detected. Grammar path crates/tree-sitter-ebnf.",
    "upstreamSemver": null,
    "version": "git-8e635b0"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-editorconfig.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/editorconfig/highlights.scm"
      ]
    },
    "bundledQueryEditors": [
      "neovim"
    ],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-valdezfomar-editorconfig-editorconfig",
    "language": "editorconfig",
    "lastUpdated": "2026-12-03",
    "name": "Editorconfig",
    "owners": [
      "ValdezFOmar"
    ],
    "package": "github.com/ValdezFOmar/tree-sitter-editorconfig",
    "sourceCommit": "fcbed283f6bf6f4f9f9f3390fc3454f2a25869f4",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 2.0.0.",
    "upstreamSemver": "2.0.0",
    "version": "git-fcbed28"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-editorconfig.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-konomanoasa-editorconfig-editorconfig",
    "language": "editorconfig",
    "lastUpdated": "2027-01-01",
    "name": "Editorconfig",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-editorconfig",
    "sourceCommit": "674c99a73d17c276b1fc1919d2e31bf871f03de8",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.13.1.",
    "upstreamSemver": "0.13.1",
    "version": "git-674c99a"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-edoc",
    "language": "edoc",
    "lastUpdated": "2022-11-23",
    "name": "Edoc",
    "owners": [
      "the-mikedavis"
    ],
    "package": "github.com/the-mikedavis/tree-sitter-edoc",
    "sourceCommit": "74774af7b45dd9cefbf9510328fc6ff2374afc50",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-74774af"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-eds",
    "language": "eds",
    "lastUpdated": "2024-10-14",
    "name": "Eds",
    "owners": [
      "uyha"
    ],
    "package": "github.com/uyha/tree-sitter-eds",
    "sourceCommit": "26d529e6cfecde391a03c21d1474eb51e0285805",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.0.1.",
    "upstreamSemver": "0.0.1",
    "version": "git-26d529e"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-eex",
    "language": "eex",
    "lastUpdated": "2022-01-12",
    "name": "Eex",
    "owners": [
      "connorlay"
    ],
    "package": "github.com/connorlay/tree-sitter-eex",
    "sourceCommit": "f742f2fe327463335e8671a87c0b9b396905d1d1",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-f742f2f"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-eiffel",
    "language": "eiffel",
    "lastUpdated": "2024-06-04",
    "name": "Eiffel",
    "owners": [
      "imustafin"
    ],
    "package": "github.com/imustafin/tree-sitter-eiffel",
    "sourceCommit": "d934fb44f1d22bb76be6b56a7b2425ab3b1daf8b",
    "summary": "Pinned in Helix. highlights queries.",
    "upstreamSemver": null,
    "version": "git-d934fb4"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-wilfred-elisp-elisp",
    "language": "elisp",
    "lastUpdated": "2026-08-18",
    "name": "Elisp",
    "owners": [
      "Wilfred"
    ],
    "package": "github.com/Wilfred/tree-sitter-elisp",
    "sourceCommit": "0cbf0906d9ee707c8c109422fba9cdd17ae13dcf",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 1.3.0.",
    "upstreamSemver": "1.3.0",
    "version": "git-0cbf090"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-elisp.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-konomanoasa-elisp-elisp",
    "language": "elisp",
    "lastUpdated": "2027-01-01",
    "name": "Elisp",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-elisp",
    "sourceCommit": "b340329df7ea3763e5e886cc89cd7a114c4fadc9",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.7.1.",
    "upstreamSemver": "0.7.1",
    "version": "git-b340329"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-elixir.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-elixir",
    "language": "elixir",
    "lastUpdated": "2026-12-21",
    "name": "Elixir",
    "owners": [
      "elixir-lang"
    ],
    "package": "github.com/elixir-lang/tree-sitter-elixir",
    "sourceCommit": "8361af680e6a25bd0cf2467f9134e452592fe841",
    "summary": "Real parser repo snapshot. highlights, tags queries. Latest release tag 0.3.5.",
    "upstreamSemver": "0.3.5",
    "version": "git-8361af6"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-elm",
    "language": "elm",
    "lastUpdated": "2026-07-20",
    "name": "Elm",
    "owners": [
      "elm-tooling"
    ],
    "package": "github.com/elm-tooling/tree-sitter-elm",
    "sourceCommit": "e1e8fea161a1e66f3997855d316be2a43e4e956f",
    "summary": "Real parser repo snapshot. highlights, injections, tags queries. Latest release tag 5.9.4.",
    "upstreamSemver": "5.9.4",
    "version": "git-e1e8fea"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-elsa",
    "language": "elsa",
    "lastUpdated": "2023-02-21",
    "name": "Elsa",
    "owners": [
      "glapa-grossklag"
    ],
    "package": "github.com/glapa-grossklag/tree-sitter-elsa",
    "sourceCommit": "0a66b2b3f3c1915e67ad2ef9f7dbd2a84820d9d7",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-0a66b2b"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-elvish",
    "language": "elvish",
    "lastUpdated": "2022-03-26",
    "name": "Elvish",
    "owners": [
      "elves"
    ],
    "package": "github.com/elves/tree-sitter-elvish",
    "sourceCommit": "e50787cadd3bc54f6d9c0704493a79078bb8a4e5",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-e50787c"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-embedded-perl",
    "language": "embedded-perl",
    "lastUpdated": "2026-03-18",
    "name": "Embedded Perl",
    "owners": [
      "jobindex-open"
    ],
    "package": "github.com/jobindex-open/tree-sitter-embedded-perl",
    "sourceCommit": "5557a53f1f59a67cbd54c25bacd0c56d43158818",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-5557a53"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-embedded_template.wasm"
      }
    ],
    "bundledQueries": {
      "injections": [
        "queries/injections-etlua.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-embedded-template",
    "language": "embedded-template",
    "lastUpdated": "2025-08-31",
    "name": "EmbeddedTemplate",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-embedded-template",
    "sourceCommit": "3499d85f0a0d937c507a4a65368f2f63772786e1",
    "summary": "Real parser repo snapshot. injections queries. Latest release tag 0.25.0. Official tree-sitter repository.",
    "upstreamSemver": "0.25.0",
    "version": "git-3499d85"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-enforce.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [
      "neovim"
    ],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-enforce",
    "language": "enforce",
    "lastUpdated": "2026-09-16",
    "name": "Enforce",
    "owners": [
      "simonvic"
    ],
    "package": "github.com/simonvic/tree-sitter-enforce",
    "sourceCommit": "f6daeccf744141c13b4a94c39d7de22307173735",
    "summary": "Real parser repo snapshot. highlights, tags queries. Latest release tag 0.4.1.",
    "upstreamSemver": "0.4.1",
    "version": "git-f6daecc"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-whatsapp-erlang-erlang",
    "language": "erlang",
    "lastUpdated": "2026-12-14",
    "name": "Erlang",
    "owners": [
      "WhatsApp"
    ],
    "package": "github.com/WhatsApp/tree-sitter-erlang",
    "sourceCommit": "4719fbf419c55d2487899c4f44e50b61a1b3989d",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.23.0.",
    "upstreamSemver": "0.23.0",
    "version": "git-4719fbf"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-the-mikedavis-erlang-erlang",
    "language": "erlang",
    "lastUpdated": "2025-09-24",
    "name": "Erlang",
    "owners": [
      "the-mikedavis"
    ],
    "package": "github.com/the-mikedavis/tree-sitter-erlang",
    "sourceCommit": "d85b18e76962d6a3ba131bc5b514d77558e82762",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.0.1.",
    "upstreamSemver": "0.0.1",
    "version": "git-d85b18e"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-esdl",
    "language": "esdl",
    "lastUpdated": "2026-02-10",
    "name": "Esdl",
    "owners": [
      "hongquan"
    ],
    "package": "github.com/hongquan/tree-sitter-esdl",
    "sourceCommit": "c824fe2bbbed6b29e50c694420aa2b377782f80a",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-c824fe2"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-expl3",
    "language": "expl3",
    "lastUpdated": "2026-12-29",
    "name": "Expl3",
    "owners": [
      "NvimTeX"
    ],
    "package": "github.com/NvimTeX/tree-sitter-expl3",
    "sourceCommit": "60b4297ba0289dfd20945d21b579e90b491b6355",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-60b4297"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-facility",
    "language": "facility",
    "lastUpdated": "2025-01-14",
    "name": "Facility",
    "owners": [
      "FacilityApi"
    ],
    "package": "github.com/FacilityApi/tree-sitter-facility",
    "sourceCommit": "e4bfd3e960de9f4b4648acb1c92e9b95b47d8cfb",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-e4bfd3e"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-faust",
    "language": "faust",
    "lastUpdated": "2026-11-29",
    "name": "Faust",
    "owners": [
      "khiner"
    ],
    "package": "github.com/khiner/tree-sitter-faust",
    "sourceCommit": "598a393136ac393839a328e5690c4879d8e040d3",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 2.0.1.",
    "upstreamSemver": "2.0.1",
    "version": "git-598a393"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-fennel",
    "language": "fennel",
    "lastUpdated": "2026-11-30",
    "name": "Fennel",
    "owners": [
      "alexmozaidze"
    ],
    "package": "github.com/alexmozaidze/tree-sitter-fennel",
    "sourceCommit": "7221fb4f80dd74669e009c2094d6e03ab8c69836",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-7221fb4"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-fga",
    "language": "fga",
    "lastUpdated": "2026-03-19",
    "name": "Fga",
    "owners": [
      "matoous"
    ],
    "package": "github.com/matoous/tree-sitter-fga",
    "sourceCommit": "ce72d1c484ba133a18e966d67be66bce85695451",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-ce72d1c"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-fidl",
    "language": "fidl",
    "lastUpdated": "2026-09-28",
    "name": "Fidl",
    "owners": [
      "google"
    ],
    "package": "github.com/google/tree-sitter-fidl",
    "sourceCommit": "bd81f6429a1539b05f52a4344bc9f6ac11d73d1f",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 1.0.0.",
    "upstreamSemver": "1.0.0",
    "version": "git-bd81f64"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [
      "neovim"
    ],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-firrtl",
    "language": "firrtl",
    "lastUpdated": "2026-12-28",
    "name": "FIRRTL",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-firrtl",
    "sourceCommit": "ca41b40915c69079c36242eaa45849201c53e89e",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 0.8.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.8.0",
    "version": "git-ca41b40"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-fish",
    "language": "fish",
    "lastUpdated": "2026-04-16",
    "name": "Fish",
    "owners": [
      "ram02z"
    ],
    "package": "github.com/ram02z/tree-sitter-fish",
    "sourceCommit": "f435b0bd772578c70e5d158b85267bb886316f88",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-f435b0b"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-flatbuffers",
    "language": "flatbuffers",
    "lastUpdated": "2024-10-24",
    "name": "Flatbuffers",
    "owners": [
      "yuanchenxi95"
    ],
    "package": "github.com/yuanchenxi95/tree-sitter-flatbuffers",
    "sourceCommit": "95e6f9ef101ea97e870bf6eebc0bd1fdfbaf5490",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-95e6f9e"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-tsx.wasm"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-typescript.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "tsx/queries/highlights.scm"
      ],
      "tags": [
        "tsx/queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-flow",
    "language": "flow",
    "lastUpdated": "2025-01-30",
    "name": "Flow",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-typescript",
    "sourceCommit": "75b3874edb2dc714fb1fd77a32013d0f8699989f",
    "summary": "Real parser repo snapshot. highlights, tags queries. Latest release tag 0.23.2. Official tree-sitter repository. Grammar path tsx.",
    "upstreamSemver": "0.23.2",
    "version": "git-75b3874"
  },
  {
    "id": "parser-foam",
    "name": "Foam",
    "language": "foam",
    "package": "github.com/FoamScience/tree-sitter-foam",
    "version": "git-a7e18f5",
    "sourceCommit": "a7e18f5b6edd1e54f19941e8a7d03d503192dbf5",
    "lastUpdated": "2027-01-01",
    "upstreamSemver": "0.5.1",
    "abi": 15,
    "owners": [
      "FoamScience"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "artifacts": [
      {
        "kind": "source-archive",
        "format": "tar.gz"
      }
    ],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 0.5.1."
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-forth",
    "language": "forth",
    "lastUpdated": "2026-06-22",
    "name": "Forth",
    "owners": [
      "AlexanderBrevig"
    ],
    "package": "github.com/AlexanderBrevig/tree-sitter-forth",
    "sourceCommit": "7190f2173060d19a2174c96bfb5b7c6f9745512b",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.2.0.",
    "upstreamSemver": "0.2.0",
    "version": "git-7190f21"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-fortran",
    "language": "fortran",
    "lastUpdated": "2026-11-12",
    "name": "Fortran",
    "owners": [
      "stadelmanma"
    ],
    "package": "github.com/stadelmanma/tree-sitter-fortran",
    "sourceCommit": "d05165a6f0bd044ba1f89865927a752dd5168e66",
    "summary": "Real parser repo snapshot. highlights, tags queries. Latest release tag 0.5.1.",
    "upstreamSemver": "0.5.1",
    "version": "git-d05165a"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-freebasic",
    "language": "freebasic",
    "lastUpdated": "2025-11-11",
    "name": "Freebasic",
    "owners": [
      "Ra77a3l3-jar"
    ],
    "package": "github.com/Ra77a3l3-jar/tree-sitter-freebasic",
    "sourceCommit": "dbf696adb4c0b9c020074e75043c90592981ee7f",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-dbf696a"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-fsh",
    "language": "fsh",
    "lastUpdated": "2024-04-27",
    "name": "Fsh",
    "owners": [
      "mgramigna"
    ],
    "package": "github.com/mgramigna/tree-sitter-fsh",
    "sourceCommit": "fad2e175099a45efbc98f000cc196d3674cc45e0",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-fad2e17"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-fsharp.wasm"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-fsharp_signature.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "fsharp/queries/highlights.scm"
      ],
      "injections": [
        "fsharp/queries/injections.scm"
      ],
      "locals": [
        "fsharp/queries/locals.scm"
      ],
      "tags": [
        "fsharp/queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-fsharp",
    "language": "fsharp",
    "lastUpdated": "2026-11-27",
    "name": "FSharp",
    "owners": [
      "ionide"
    ],
    "package": "github.com/ionide/tree-sitter-fsharp",
    "sourceCommit": "2e040feeae1044d9b763b592d83f829de5b4ec82",
    "summary": "Real parser repo snapshot. highlights, injections, locals, tags queries. Latest release tag 0.3.13. Grammar path fsharp.",
    "upstreamSemver": "0.3.13",
    "version": "git-2e040fe"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-fsharp.wasm"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-fsharp_signature.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "fsharp_signature/queries/highlights.scm"
      ],
      "injections": [
        "fsharp_signature/queries/injections.scm"
      ],
      "locals": [
        "fsharp_signature/queries/locals.scm"
      ],
      "tags": [
        "fsharp_signature/queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-fsharp-signature",
    "language": "fsharp_signature",
    "lastUpdated": "2026-11-27",
    "name": "FSharpSignature",
    "owners": [
      "ionide"
    ],
    "package": "github.com/ionide/tree-sitter-fsharp",
    "sourceCommit": "2e040feeae1044d9b763b592d83f829de5b4ec82",
    "summary": "Real parser repo snapshot. highlights, injections, locals, tags queries. Latest release tag 0.3.13. Grammar path fsharp_signature.",
    "upstreamSemver": "0.3.13",
    "version": "git-2e040fe"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-func",
    "language": "func",
    "lastUpdated": "2026-12-28",
    "name": "FunC",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-func",
    "sourceCommit": "ca78b0af32a4b68b0ec973b783deba3681005f40",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 1.0.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "1.0.0",
    "version": "git-ca78b0a"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-gap.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "locals": [
        "queries/locals_ts.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "locals",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-gap",
    "language": "gap",
    "lastUpdated": "2026-06-11",
    "name": "gap",
    "owners": [
      "gap-system"
    ],
    "package": "github.com/gap-system/tree-sitter-gap",
    "sourceCommit": "96fe2e49745ecd62b80cd19dca01fb52b83f93a1",
    "summary": "Real parser repo snapshot. highlights, locals, tags queries. Latest release tag 0.3.1.",
    "upstreamSemver": "0.3.1",
    "version": "git-96fe2e4"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-gaptst.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-gaptst",
    "language": "gaptst",
    "lastUpdated": "2024-12-27",
    "name": "gaptst",
    "owners": [
      "gap-system"
    ],
    "package": "github.com/gap-system/tree-sitter-gaptst",
    "sourceCommit": "69086d7627c03e1f4baf766bcef14c60d9e92331",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 0.4.2.",
    "upstreamSemver": "0.4.2",
    "version": "git-69086d7"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-gas",
    "language": "gas",
    "lastUpdated": "2025-11-18",
    "name": "Gas",
    "owners": [
      "sirius94"
    ],
    "package": "github.com/sirius94/tree-sitter-gas",
    "sourceCommit": "5d6c0a0b4d7b6f35913906ba922fe38064a9bede",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-5d6c0a0"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-gdscript",
    "language": "gdscript",
    "lastUpdated": "2026-10-21",
    "name": "GDScript",
    "owners": [
      "PrestonKnopp"
    ],
    "package": "github.com/PrestonKnopp/tree-sitter-gdscript",
    "sourceCommit": "872e2e96905892c954da4101c74b884d0155f4d8",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 6.1.0.",
    "upstreamSemver": "6.1.0",
    "version": "git-872e2e9"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "locals",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-gdshader",
    "language": "gdshader",
    "lastUpdated": "2025-11-23",
    "name": "Gdshader",
    "owners": [
      "airblast-dev"
    ],
    "package": "github.com/airblast-dev/tree-sitter-gdshader",
    "sourceCommit": "68268631c8b6dc093985f1246b099f81b30ea7d1",
    "summary": "Real parser repo snapshot. highlights, locals, tags queries. Latest release tag 0.4.0.",
    "upstreamSemver": "0.4.0",
    "version": "git-6826863"
  },
  {
    "abi": null,
    "artifacts": [],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": false,
      "wasm": false
    },
    "id": "parser-gemini",
    "language": "gemini",
    "lastUpdated": null,
    "name": "Gemini",
    "owners": [
      "~nbsp"
    ],
    "package": "git.sr.ht/~nbsp/tree-sitter-gemini",
    "sourceCommit": "3cc5e4bdf572d5df4277fc2e54d6299bd59a54b3",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-3cc5e4b"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-gherkin",
    "language": "gherkin",
    "lastUpdated": "2024-07-04",
    "name": "Gherkin",
    "owners": [
      "SamyAB"
    ],
    "package": "github.com/SamyAB/tree-sitter-gherkin",
    "sourceCommit": "43873ee8de16476635b48d52c46f5b6407cb5c09",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-43873ee"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-ghexpr-windows.wasm"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-ghexpr.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-ghexpr",
    "language": "ghexpr",
    "lastUpdated": "2027-01-01",
    "name": "Ghexpr",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-ghexpr",
    "sourceCommit": "63ba91c17fff4987bd6a77cea23ebefe9d845199",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.3.1.",
    "upstreamSemver": "0.3.1",
    "version": "git-63ba91c"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-ghexpr-windows.wasm"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-ghexpr.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "ghexpr_windows/queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-ghexpr-windows",
    "language": "ghexpr_windows",
    "lastUpdated": "2027-01-01",
    "name": "Ghexpr Windows",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-ghexpr",
    "sourceCommit": "63ba91c17fff4987bd6a77cea23ebefe9d845199",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.3.1. Grammar path ghexpr_windows.",
    "upstreamSemver": "0.3.1",
    "version": "git-63ba91c"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-ghostty",
    "language": "ghostty",
    "lastUpdated": "2026-05-07",
    "name": "Ghostty",
    "owners": [
      "bezhermoso"
    ],
    "package": "github.com/bezhermoso/tree-sitter-ghostty",
    "sourceCommit": "4a0fd2ae492c6bbfd13a134067ee4258f0e0f189",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-4a0fd2a"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-git-config",
    "language": "git-config",
    "lastUpdated": "2026-07-20",
    "name": "GitConfig",
    "owners": [
      "the-mikedavis"
    ],
    "package": "github.com/the-mikedavis/tree-sitter-git-config",
    "sourceCommit": "3a61756a81a86291a0f48e3eeeaa0692b9981aa9",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.0.0.",
    "upstreamSemver": "0.0.0",
    "version": "git-3a61756"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-git_rebase.wasm"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-git-rebase",
    "language": "git_rebase",
    "lastUpdated": "2026-05-25",
    "name": "GitRebase",
    "owners": [
      "the-mikedavis"
    ],
    "package": "github.com/the-mikedavis/tree-sitter-git-rebase",
    "sourceCommit": "32686d6b72980b36f876ae2d07719c9c3ed154e2",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 1.0.0.",
    "upstreamSemver": "1.0.0",
    "version": "git-32686d6"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-gitattributes.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-konomanoasa-gitattributes-gitattributes",
    "language": "gitattributes",
    "lastUpdated": "2027-01-01",
    "name": "Gitattributes",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-gitattributes",
    "sourceCommit": "9f9c68edf576cb2debd9a3d000a4f95eabcaac41",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.12.1.",
    "upstreamSemver": "0.12.1",
    "version": "git-9f9c68e"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-mtoohey31-gitattributes-gitattributes",
    "language": "gitattributes",
    "lastUpdated": "2022-05-04",
    "name": "Gitattributes",
    "owners": [
      "mtoohey31"
    ],
    "package": "github.com/mtoohey31/tree-sitter-gitattributes",
    "sourceCommit": "3dd50808e3096f93dccd5e9dc7dc3dba2eb12dc4",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-3dd5080"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-tree-sitter-grammars-gitattributes-gitattributes",
    "language": "gitattributes",
    "lastUpdated": "2026-12-28",
    "name": "GitAttributes",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-gitattributes",
    "sourceCommit": "7f48311d6b1a83c1a1f5a0c16f7b36e13002ca30",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.2.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.2.0",
    "version": "git-7f48311"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-gitcommit",
    "language": "gitcommit",
    "lastUpdated": "2026-09-08",
    "name": "gitcommit",
    "owners": [
      "gbprod"
    ],
    "package": "github.com/gbprod/tree-sitter-gitcommit",
    "sourceCommit": "55a265cf763ec15d6e2d96bb206e3f5e30d82bae",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.5.0.",
    "upstreamSemver": "0.5.0",
    "version": "git-55a265c"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-gitconfig.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-gitconfig",
    "language": "gitconfig",
    "lastUpdated": "2027-01-01",
    "name": "Gitconfig",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-gitconfig",
    "sourceCommit": "8c3ed3156fd2bd82f972ce470436e1e250038f7b",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.10.3.",
    "upstreamSemver": "0.10.3",
    "version": "git-8c3ed31"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-gitignore.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-konomanoasa-gitignore-gitignore",
    "language": "gitignore",
    "lastUpdated": "2027-01-01",
    "name": "Gitignore",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-gitignore",
    "sourceCommit": "a444cdaf4e0ca9e33e35a78405180e7b3870b397",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.11.1.",
    "upstreamSemver": "0.11.1",
    "version": "git-a444cda"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-shunsambongi-gitignore-gitignore",
    "language": "gitignore",
    "lastUpdated": "2022-05-04",
    "name": "Gitignore",
    "owners": [
      "shunsambongi"
    ],
    "package": "github.com/shunsambongi/tree-sitter-gitignore",
    "sourceCommit": "f4685bf11ac466dd278449bcfe5fd014e94aa504",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-f4685bf"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-gleam",
    "language": "gleam",
    "lastUpdated": "2026-09-18",
    "name": "Gleam",
    "owners": [
      "gleam-lang"
    ],
    "package": "github.com/gleam-lang/tree-sitter-gleam",
    "sourceCommit": "fa6d0d94804f1b342e175865a3dbeb316ee5115e",
    "summary": "Real parser repo snapshot. highlights, injections, locals, tags queries. Latest release tag 1.0.0.",
    "upstreamSemver": "1.0.0",
    "version": "git-fa6d0d9"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "folds": [
        "queries/glimmer/folds.scm"
      ],
      "highlights": [
        "queries/glimmer/highlights.scm"
      ],
      "indents": [
        "queries/glimmer/indents.scm"
      ],
      "injections": [
        "queries/glimmer/injections.scm"
      ],
      "locals": [
        "queries/glimmer/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "folds",
      "highlights",
      "indents",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-glimmer",
    "language": "glimmer",
    "lastUpdated": "2026-07-03",
    "name": "Glimmer",
    "owners": [
      "ember-tooling"
    ],
    "package": "github.com/ember-tooling/tree-sitter-glimmer",
    "sourceCommit": "c67a73679db2945a686ca45d3e5318d86138e72a",
    "summary": "Real parser repo snapshot. folds, highlights, indents, injections, locals queries. Latest release tag 1.6.0-tree-sitter-glimmer.",
    "upstreamSemver": "1.6.0-tree-sitter-glimmer",
    "version": "git-c67a736"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "./queries/highlights.scm"
      ],
      "locals": [
        "./queries/locals.scm"
      ],
      "tags": [
        "./queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "locals",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-glimmer-javascript",
    "language": "glimmer-javascript",
    "lastUpdated": "2026-05-14",
    "name": "GlimmerJavascript",
    "owners": [
      "ember-tooling"
    ],
    "package": "github.com/ember-tooling/tree-sitter-glimmer-javascript",
    "sourceCommit": "d9cf7a2f1dad3c6b660148eaf77e955d418fdb8b",
    "summary": "Real parser repo snapshot. highlights, locals, tags queries. Latest release tag 0.2.0-tree-sitter-glimmer-javascript. Grammar path ./.",
    "upstreamSemver": "0.2.0-tree-sitter-glimmer-javascript",
    "version": "git-d9cf7a2"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "./queries/highlights.scm"
      ],
      "locals": [
        "./queries/locals.scm"
      ],
      "tags": [
        "./queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "locals",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-glimmer-typescript",
    "language": "glimmer-typescript",
    "lastUpdated": "2026-12-16",
    "name": "GlimmerTypescript",
    "owners": [
      "ember-tooling"
    ],
    "package": "github.com/ember-tooling/tree-sitter-glimmer-typescript",
    "sourceCommit": "d4485f6d69392428cd8bbb4cbc035ddea5520ad5",
    "summary": "Real parser repo snapshot. highlights, locals, tags queries. Latest release tag 0.3.1. Grammar path ./.",
    "upstreamSemver": "0.3.1",
    "version": "git-d4485f6"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-glsl",
    "language": "glsl",
    "lastUpdated": "2026-12-28",
    "name": "Glsl",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-glsl",
    "sourceCommit": "efcc73be71fbe9aca568b6d0caf78c1db5c2404b",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.2.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.2.0",
    "version": "git-efcc73b"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-tree-sitter-grammars-gn-gn",
    "language": "gn",
    "lastUpdated": "2026-12-28",
    "name": "GN",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-gn",
    "sourceCommit": "e5eb1fcb6808c24cbbd5849330bc136febe00c08",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 1.0.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "1.0.0",
    "version": "git-e5eb1fc"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-willcassella-gn-gn",
    "language": "gn",
    "lastUpdated": "2023-12-10",
    "name": "Gn",
    "owners": [
      "willcassella"
    ],
    "package": "github.com/willcassella/tree-sitter-gn",
    "sourceCommit": "fbaa7b3d52b958e3ac06e15416e1785138bde063",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-fbaa7b3"
  },
  {
    "abi": null,
    "artifacts": [],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": false,
      "wasm": false
    },
    "id": "parser-maribu-gnuplot-gnuplot",
    "language": "gnuplot",
    "lastUpdated": null,
    "name": "Gnuplot",
    "owners": [
      "maribu"
    ],
    "package": "codeberg.org/maribu/tree-sitter-gnuplot",
    "sourceCommit": "21a3a3929facb964b3592daeb69119294ff84cf2",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-21a3a39"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-dpezto-gnuplot-gnuplot",
    "language": "gnuplot",
    "lastUpdated": "2026-12-27",
    "name": "yes",
    "owners": [
      "dpezto"
    ],
    "package": "github.com/dpezto/tree-sitter-gnuplot",
    "sourceCommit": "6822dfbc7dcfec92f0fb9d8cd2ba4e18b18ad419",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 5.0.0.",
    "upstreamSemver": "5.0.0",
    "version": "git-6822dfb"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-go.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-konomanoasa-go-go",
    "language": "go",
    "lastUpdated": "2027-01-01",
    "name": "Go",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-go",
    "sourceCommit": "8428415699b376a201696858b80c7437b50c6166",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.5.4.",
    "upstreamSemver": "0.5.4",
    "version": "git-8428415"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-stefanvanburen-go-go",
    "language": "go",
    "lastUpdated": "2026-12-16",
    "name": "Go",
    "owners": [
      "stefanvanburen"
    ],
    "package": "github.com/stefanvanburen/tree-sitter-go",
    "sourceCommit": "v0.25.2",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-v0.25.2"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-go.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-tree-sitter-go-go",
    "language": "go",
    "lastUpdated": "2025-09-15",
    "name": "Go",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-go",
    "sourceCommit": "2346a3ab1bb3857b48b29d779a1ef9799a248cd7",
    "summary": "Real parser repo snapshot. highlights, tags queries. Latest release tag 0.25.0. Official tree-sitter repository.",
    "upstreamSemver": "0.25.0",
    "version": "git-2346a3a"
  },
  {
    "abi": null,
    "artifacts": [],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": false,
      "wasm": false
    },
    "id": "parser-go-format-string",
    "language": "go-format-string",
    "lastUpdated": null,
    "name": "Go Format String",
    "owners": [
      "kpbaks"
    ],
    "package": "codeberg.org/kpbaks/tree-sitter-go-format-string",
    "sourceCommit": "06587ea641155db638f46a32c959d68796cd36bb",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-06587ea"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-go-template",
    "language": "go-template",
    "lastUpdated": "2026-10-02",
    "name": "GoTemplate",
    "owners": [
      "ngalaiko"
    ],
    "package": "github.com/ngalaiko/tree-sitter-go-template",
    "sourceCommit": "06b2fd2ac32a7be71cdcf925eeeb868a68e2acde",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.19.5.",
    "upstreamSemver": "0.19.5",
    "version": "git-06b2fd2"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-go-template-helm",
    "language": "go-template-helm",
    "lastUpdated": "2026-10-02",
    "name": "GoTemplateHelm",
    "owners": [
      "ngalaiko"
    ],
    "package": "github.com/ngalaiko/tree-sitter-go-template",
    "sourceCommit": "06b2fd2ac32a7be71cdcf925eeeb868a68e2acde",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.19.5. Grammar path dialects/helm.",
    "upstreamSemver": "0.19.5",
    "version": "git-06b2fd2"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-goctl",
    "language": "goctl",
    "lastUpdated": "2024-08-14",
    "name": "Goctl",
    "owners": [
      "chaozwn"
    ],
    "package": "github.com/chaozwn/tree-sitter-goctl",
    "sourceCommit": "49c43532689fe1f53e8b9e009d0521cab02c432b",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-49c4353"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-godot-resource",
    "language": "godot_resource",
    "lastUpdated": "2025-09-27",
    "name": "GodotResource",
    "owners": [
      "PrestonKnopp"
    ],
    "package": "github.com/PrestonKnopp/tree-sitter-godot-resource",
    "sourceCommit": "302c1895f54bf74d53a08572f7b26a6614209adc",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.7.0.",
    "upstreamSemver": "0.7.0",
    "version": "git-302c189"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-camdencheek-go-mod-gomod",
    "language": "gomod",
    "lastUpdated": "2025-10-23",
    "name": "Gomod",
    "owners": [
      "camdencheek"
    ],
    "package": "github.com/camdencheek/tree-sitter-go-mod",
    "sourceCommit": "2e886870578eeba1927a2dc4bd2e2b3f598c5f9a",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 1.1.0.",
    "upstreamSemver": "1.1.0",
    "version": "git-2e88687"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-gomod.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-konomanoasa-gomod-gomod",
    "language": "gomod",
    "lastUpdated": "2027-01-01",
    "name": "Gomod",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-gomod",
    "sourceCommit": "7a21508c9f161232c10a339c32d50405375c24dc",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.7.0.",
    "upstreamSemver": "0.7.0",
    "version": "git-7a21508"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-gomod-orchard",
    "language": "gomod_orchard",
    "lastUpdated": "2026-10-29",
    "name": "GoModOrchard",
    "owners": [
      "grammar-orchard"
    ],
    "package": "github.com/grammar-orchard/tree-sitter-gomod-orchard",
    "sourceCommit": "97801af57aac43d45fb68dab0ac47f0d0ab18bd1",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.5.8.",
    "upstreamSemver": "0.5.8",
    "version": "git-97801af"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-gosum.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-konomanoasa-gosum-gosum",
    "language": "gosum",
    "lastUpdated": "2027-01-01",
    "name": "Gosum",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-gosum",
    "sourceCommit": "fa503d69d691585e937e64e61b1e6a619d6b1242",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.4.4.",
    "upstreamSemver": "0.4.4",
    "version": "git-fa503d6"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-tree-sitter-grammars-go-sum-gosum",
    "language": "gosum",
    "lastUpdated": "2026-12-28",
    "name": "GoSum",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-go-sum",
    "sourceCommit": "f54d6a4e7659fce9de7305832895b25b6fc3b03c",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 1.0.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "1.0.0",
    "version": "git-f54d6a4"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-gosum-orchard",
    "language": "gosum_orchard",
    "lastUpdated": "2026-10-29",
    "name": "GoSumOrchard",
    "owners": [
      "grammar-orchard"
    ],
    "package": "github.com/grammar-orchard/tree-sitter-gosum-orchard",
    "sourceCommit": "f7e6201c40ddd55000e22551a749161ad7b9392f",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.3.4.",
    "upstreamSemver": "0.3.4",
    "version": "git-f7e6201"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-gotmpl",
    "language": "gotmpl",
    "lastUpdated": "2026-03-21",
    "name": "Gotmpl",
    "owners": [
      "ngalaiko"
    ],
    "package": "github.com/ngalaiko/tree-sitter-go-template",
    "sourceCommit": "aa71f63de226c5592dfbfc1f29949522d7c95fac",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-aa71f63"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-gowork.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-konomanoasa-gowork-gowork",
    "language": "gowork",
    "lastUpdated": "2027-01-01",
    "name": "Gowork",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-gowork",
    "sourceCommit": "4e63de4b7f5fbb4f87d186802cac47a2546ef9f9",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.7.0.",
    "upstreamSemver": "0.7.0",
    "version": "git-4e63de4"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-omertuc-go-work-gowork",
    "language": "gowork",
    "lastUpdated": "2021-12-18",
    "name": "Gowork",
    "owners": [
      "omertuc"
    ],
    "package": "github.com/omertuc/tree-sitter-go-work",
    "sourceCommit": "6dd9dd79fb51e9f2abc829d5e97b15015b6a8ae2",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-6dd9dd7"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-gpg",
    "language": "gpg",
    "lastUpdated": "2026-12-28",
    "name": "GPG",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-gpg-config",
    "sourceCommit": "95271efb4dd6dbfc6d9a487da9995b4b93a06ce6",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.3.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.3.0",
    "version": "git-95271ef"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-gpr",
    "language": "gpr",
    "lastUpdated": "2024-08-13",
    "name": "Gpr",
    "owners": [
      "brownts"
    ],
    "package": "github.com/brownts/tree-sitter-gpr",
    "sourceCommit": "cea857d3c18d1385d1f5b66cd09ea1e44173945c",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-cea857d"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-bkegley-graphql-graphql",
    "language": "graphql",
    "lastUpdated": "2021-05-10",
    "name": "Graphql",
    "owners": [
      "bkegley"
    ],
    "package": "github.com/bkegley/tree-sitter-graphql",
    "sourceCommit": "5e66e961eee421786bdda8495ed1db045e06b5fe",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-5e66e96"
  },
  {
    "id": "parser-joowani-graphql-graphql",
    "name": "Graphql",
    "language": "graphql",
    "package": "github.com/joowani/tree-sitter-graphql",
    "version": "git-5d14079",
    "sourceCommit": "5d140793243a8f4a22e05b099cf597b6d5187fcd",
    "lastUpdated": "2026-12-31",
    "upstreamSemver": null,
    "abi": 15,
    "owners": [
      "joowani"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "artifacts": [
      {
        "kind": "source-archive",
        "format": "tar.gz"
      }
    ],
    "bundledQueryKinds": [],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "summary": "Pinned in nvim-treesitter. No bundled query files detected."
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-gren",
    "language": "gren",
    "lastUpdated": "2024-12-16",
    "name": "Gren",
    "owners": [
      "gren-lang"
    ],
    "package": "github.com/gren-lang/tree-sitter-gren",
    "sourceCommit": "76554f4f2339f5a24eed19c58f2079b51c694152",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-76554f4"
  },
  {
    "abi": null,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-decodetalkers-groovy-groovy",
    "language": "groovy",
    "lastUpdated": "2026-11-08",
    "name": "Groovy",
    "owners": [
      "Decodetalkers"
    ],
    "package": "github.com/Decodetalkers/tree-sitter-groovy",
    "sourceCommit": "44989d65d8e8142344583a1976039b5bbeb280c7",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.0.2.",
    "upstreamSemver": "0.0.2",
    "version": "git-44989d6"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-murtaza64-groovy-groovy",
    "language": "groovy",
    "lastUpdated": "2026-09-27",
    "name": "Groovy",
    "owners": [
      "murtaza64"
    ],
    "package": "github.com/murtaza64/tree-sitter-groovy",
    "sourceCommit": "2a6ddd558b6aa39c5b77d8db9fe9baf817486b2c",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.0.1.",
    "upstreamSemver": "0.0.1",
    "version": "git-2a6ddd5"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-groq.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-groq",
    "language": "groq",
    "lastUpdated": "2025-07-18",
    "name": "Groq",
    "owners": [
      "ajrussellaudio"
    ],
    "package": "github.com/ajrussellaudio/tree-sitter-groq",
    "sourceCommit": "1fa1ab0eb391a270957e8ad8c731b492e3645649",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 1.0.0.",
    "upstreamSemver": "1.0.0",
    "version": "git-1fa1ab0"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-gstlaunch",
    "language": "gstlaunch",
    "lastUpdated": "2026-12-28",
    "name": "Gstlaunch",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-gstlaunch",
    "sourceCommit": "801457a55a776ff95b0a0ec9cb51b6727351e779",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.1.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.1.0",
    "version": "git-801457a"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-gyp.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-gyp",
    "language": "gyp",
    "lastUpdated": "2027-01-01",
    "name": "Gyp",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-gyp",
    "sourceCommit": "62cc13b5c2800fb8b650bc7b02f8f00017a58c40",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.7.1.",
    "upstreamSemver": "0.7.1",
    "version": "git-62cc13b"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-hack",
    "language": "hack",
    "lastUpdated": "2025-11-03",
    "name": "Hack",
    "owners": [
      "slackhq"
    ],
    "package": "github.com/slackhq/tree-sitter-hack",
    "sourceCommit": "1a7ded90288189746c54861ac144ede97df95081",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-1a7ded9"
  },
  {
    "abi": null,
    "artifacts": [],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": false,
      "wasm": false
    },
    "id": "parser-ecs-hare-hare",
    "language": "hare",
    "lastUpdated": null,
    "name": "Hare",
    "owners": [
      "~ecs"
    ],
    "package": "git.sr.ht/~ecs/tree-sitter-hare",
    "sourceCommit": "07035a248943575444aa0b893ffe306e1444c0ab",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-07035a2"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [
      "neovim"
    ],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-tree-sitter-grammars-hare-hare",
    "language": "hare",
    "lastUpdated": "2026-12-28",
    "name": "Hare",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-hare",
    "sourceCommit": "7425b8cfc2fa6eb97be955e4e1303a46b1ea21da",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 1.0.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "1.0.0",
    "version": "git-7425b8c"
  },
  {
    "abi": null,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-tree-sitter-grammars-haskell-haskell",
    "language": "haskell",
    "lastUpdated": "2026-12-30",
    "name": "Haskell",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-haskell",
    "sourceCommit": "93a66d79eb90c5e81bd4a2d71694c749bdf69c95",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.23.1. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.23.1",
    "version": "git-93a66d7"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-haskell.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-tree-sitter-haskell-haskell",
    "language": "haskell",
    "lastUpdated": "2026-09-30",
    "name": "Haskell",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-haskell",
    "sourceCommit": "97288e585b0bd44199720280d067fa35bacd81ff",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.24.1. Official tree-sitter repository.",
    "upstreamSemver": "0.24.1",
    "version": "git-97288e5"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-haskell-literate",
    "language": "haskell-literate",
    "lastUpdated": "2025-10-30",
    "name": "Haskell Literate",
    "owners": [
      "LaurentRDC"
    ],
    "package": "github.com/LaurentRDC/tree-sitter-haskell-literate",
    "sourceCommit": "8ad7bd1b1595f4cc1a4ccc775d4a3c460f43a596",
    "summary": "Pinned in Helix. highlights queries.",
    "upstreamSemver": null,
    "version": "git-8ad7bd1"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-haskell-persistent",
    "language": "haskell-persistent",
    "lastUpdated": "2023-06-06",
    "name": "Haskell Persistent",
    "owners": [
      "MercuryTechnologies"
    ],
    "package": "github.com/MercuryTechnologies/tree-sitter-haskell-persistent",
    "sourceCommit": "58a6ccfd56d9f1de8fb9f77e6c42151f8f0d0f3d",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-58a6ccf"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-haxe",
    "language": "haxe",
    "lastUpdated": "2026-07-09",
    "name": "Haxe",
    "owners": [
      "vantreeseba"
    ],
    "package": "github.com/vantreeseba/tree-sitter-haxe",
    "sourceCommit": "a25faf5efa842502a326ec803cfbe5a442a11e7c",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.6.0.",
    "upstreamSemver": "0.6.0",
    "version": "git-a25faf5"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-hcl.wasm"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-terraform.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/hcl/highlights.scm"
      ],
      "injections": [
        "queries/hcl/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-hcl",
    "language": "hcl",
    "lastUpdated": "2026-12-30",
    "name": "HCL",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-hcl",
    "sourceCommit": "ab500d33245a48ddd76a95e75877c26711d31120",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 2.0.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "2.0.0",
    "version": "git-ab500d3"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-hdl",
    "language": "hdl",
    "lastUpdated": "2025-09-09",
    "name": "Hdl",
    "owners": [
      "quantonganh"
    ],
    "package": "github.com/quantonganh/tree-sitter-hdl",
    "sourceCommit": "2199fdf1d302100a53002ea2cf540999119836a0",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-2199fdf"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-heex",
    "language": "heex",
    "lastUpdated": "2026-03-23",
    "name": "Heex",
    "owners": [
      "phoenixframework"
    ],
    "package": "github.com/phoenixframework/tree-sitter-heex",
    "sourceCommit": "5842537f734d7c12685bf27d6005313e3e5a47a0",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.9.0.",
    "upstreamSemver": "0.9.0",
    "version": "git-5842537"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-helm",
    "language": "helm",
    "lastUpdated": "2026-10-02",
    "name": "Helm",
    "owners": [
      "ngalaiko"
    ],
    "package": "github.com/ngalaiko/tree-sitter-go-template",
    "sourceCommit": "06b2fd2ac32a7be71cdcf925eeeb868a68e2acde",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected. Grammar path dialects/helm.",
    "upstreamSemver": null,
    "version": "git-06b2fd2"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-hjson",
    "language": "hjson",
    "lastUpdated": "2021-08-02",
    "name": "Hjson",
    "owners": [
      "winston0410"
    ],
    "package": "github.com/winston0410/tree-sitter-hjson",
    "sourceCommit": "02fa3b79b3ff9a296066da6277adfc3f26cbc9e0",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-02fa3b7"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-hlsl",
    "language": "hlsl",
    "lastUpdated": "2026-12-28",
    "name": "Hlsl",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-hlsl",
    "sourceCommit": "5df514dff95c2af6ddafb75b7daafc524b4f4adc",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.2.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.2.0",
    "version": "git-5df514d"
  },
  {
    "abi": null,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-hlsplaylist",
    "language": "hlsplaylist",
    "lastUpdated": "2026-10-30",
    "name": "Hlsplaylist",
    "owners": [
      "Freed-Wu"
    ],
    "package": "github.com/Freed-Wu/tree-sitter-hlsplaylist",
    "sourceCommit": "138d60bb9930f25188fbce4ff4d8c962414ff664",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.0.5.",
    "upstreamSemver": "0.0.5",
    "version": "git-138d60b"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-hocon",
    "language": "hocon",
    "lastUpdated": "2022-11-07",
    "name": "Hocon",
    "owners": [
      "antosha417"
    ],
    "package": "github.com/antosha417/tree-sitter-hocon",
    "sourceCommit": "c390f10519ae69fdb03b3e5764f5592fb6924bcc",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-c390f10"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-hoon",
    "language": "hoon",
    "lastUpdated": "2024-12-17",
    "name": "Hoon",
    "owners": [
      "urbit-pilled"
    ],
    "package": "github.com/urbit-pilled/tree-sitter-hoon",
    "sourceCommit": "1545137aadcc63660c47db9ad98d02fa602655d0",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-1545137"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-hosts",
    "language": "hosts",
    "lastUpdated": "2022-12-01",
    "name": "Hosts",
    "owners": [
      "ath3"
    ],
    "package": "github.com/ath3/tree-sitter-hosts",
    "sourceCommit": "301b9379ce7dfc8bdbe2c2699a6887dcb73953f9",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-301b937"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-html.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-konomanoasa-html-html",
    "language": "html",
    "lastUpdated": "2027-01-01",
    "name": "Html",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-html",
    "sourceCommit": "68cd3b816ba507e391f5251d0881484f1ebb0a4b",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.7.2.",
    "upstreamSemver": "0.7.2",
    "version": "git-68cd3b8"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-tree-sitter-grammars-html-html",
    "language": "html",
    "lastUpdated": "2026-12-31",
    "name": "HTML",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-html",
    "sourceCommit": "7112154f8297daeacebb8b87e4487362ce35bb0c",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 0.23.2. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.23.2",
    "version": "git-7112154"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-html.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-tree-sitter-html-html",
    "language": "html",
    "lastUpdated": "2025-09-15",
    "name": "HTML",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-html",
    "sourceCommit": "73a3947324f6efddf9e17c0ea58d454843590cc0",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 0.23.2. Official tree-sitter repository.",
    "upstreamSemver": "0.23.2",
    "version": "git-73a3947"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-htmldjango",
    "language": "htmldjango",
    "lastUpdated": "2026-05-17",
    "name": "htmlDjango",
    "owners": [
      "interdependence"
    ],
    "package": "github.com/interdependence/tree-sitter-htmldjango",
    "sourceCommit": "a10318892603d9a0b925df7cc7771a840304b997",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 1.0.0.",
    "upstreamSemver": "1.0.0",
    "version": "git-a103188"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-http",
    "language": "http",
    "lastUpdated": "2025-03-29",
    "name": "Http",
    "owners": [
      "rest-nvim"
    ],
    "package": "github.com/rest-nvim/tree-sitter-http",
    "sourceCommit": "db8b4398de90b6d0b6c780aba96aaa2cd8e9202c",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-db8b439"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-hurl.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-hurl",
    "language": "hurl",
    "lastUpdated": "2026-10-21",
    "name": "Hurl",
    "owners": [
      "pfeiferj"
    ],
    "package": "github.com/pfeiferj/tree-sitter-hurl",
    "sourceCommit": "83defb6c6577442ffdf313f0e464e1524094ea01",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 1.8.0.",
    "upstreamSemver": "1.8.0",
    "version": "git-83defb6"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-hyprlang.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/hyprlang/highlights.scm"
      ],
      "injections": [
        "queries/hyprlang/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-hyprlang",
    "language": "hyprlang",
    "lastUpdated": "2026-12-28",
    "name": "Hyprlang",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-hyprlang",
    "sourceCommit": "e4f30407068eb1d1a077822668bb3f2add888124",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 3.1.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "3.1.0",
    "version": "git-e4f3040"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-idl",
    "language": "idl",
    "lastUpdated": "2026-10-10",
    "name": "idl",
    "owners": [
      "cathaysia"
    ],
    "package": "github.com/cathaysia/tree-sitter-idl",
    "sourceCommit": "bba2a7b82ee5a6619463da9871adf4bdc7ff08c6",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 3.19.0.",
    "upstreamSemver": "3.19.0",
    "version": "git-bba2a7b"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-idris",
    "language": "idris",
    "lastUpdated": "2026-10-26",
    "name": "Idris",
    "owners": [
      "kayhide"
    ],
    "package": "github.com/kayhide/tree-sitter-idris",
    "sourceCommit": "5104c80fda9cb767f8d8000452c38ddf09ecb382",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-5104c80"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-iex",
    "language": "iex",
    "lastUpdated": "2022-01-08",
    "name": "Iex",
    "owners": [
      "elixir-lang"
    ],
    "package": "github.com/elixir-lang/tree-sitter-iex",
    "sourceCommit": "39f20bb51f502e32058684e893c0c0b00bb2332c",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-39f20bb"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-ini",
    "language": "ini",
    "lastUpdated": "2025-12-08",
    "name": "Ini",
    "owners": [
      "justinmk"
    ],
    "package": "github.com/justinmk/tree-sitter-ini",
    "sourceCommit": "e4018b5176132b4f3c5d6e61cea383f42288d0f5",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 1.4.0.",
    "upstreamSemver": "1.4.0",
    "version": "git-e4018b5"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-ink",
    "language": "ink",
    "lastUpdated": "2026-05-04",
    "name": "Ink",
    "owners": [
      "wldmr"
    ],
    "package": "github.com/wldmr/tree-sitter-ink",
    "sourceCommit": "632072bab485ab4c705c39cb9aae9eaeac6893ba",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-632072b"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-inko.wasm"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-inko",
    "language": "inko",
    "lastUpdated": "2026-10-29",
    "name": "Inko",
    "owners": [
      "inko-lang"
    ],
    "package": "github.com/inko-lang/tree-sitter-inko",
    "sourceCommit": "c982d0da981e4fe134cd7fd57e346099440a7942",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.9.0.",
    "upstreamSemver": "0.9.0",
    "version": "git-c982d0d"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-css.wasm"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-inline-css.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "inline_css/queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-inline-css",
    "language": "inline_css",
    "lastUpdated": "2027-01-01",
    "name": "Inline Css",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-css",
    "sourceCommit": "df3e3e3e08de677488d8fc30702da8d54a50031f",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.8.1. Grammar path inline_css.",
    "upstreamSemver": "0.8.1",
    "version": "git-df3e3e3"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-ispc",
    "language": "ispc",
    "lastUpdated": "2026-12-28",
    "name": "ISPC",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-ispc",
    "sourceCommit": "2beea753511cffdab5a8a35d308029a7fc1ed7f6",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.2.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.2.0",
    "version": "git-2beea75"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-janet",
    "language": "janet",
    "lastUpdated": "2025-09-18",
    "name": "Janet",
    "owners": [
      "GrayJack"
    ],
    "package": "github.com/GrayJack/tree-sitter-janet",
    "sourceCommit": "64db751b233ba44ce06fa6c729701bdf87779011",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-64db751"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-janet-simple",
    "language": "janet_simple",
    "lastUpdated": "2026-03-29",
    "name": "JanetSimple",
    "owners": [
      "sogaiu"
    ],
    "package": "github.com/sogaiu/tree-sitter-janet-simple",
    "sourceCommit": "3c1bdcfff374138da03a1db25c75efce623910fe",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.0.8.",
    "upstreamSemver": "0.0.8",
    "version": "git-3c1bdcf"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-java.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-java",
    "language": "java",
    "lastUpdated": "2025-09-15",
    "name": "Java",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-java",
    "sourceCommit": "e10607b45ff745f5f876bfa3e94fbcc6b44bdc11",
    "summary": "Real parser repo snapshot. highlights, tags queries. Latest release tag 0.23.5. Official tree-sitter repository.",
    "upstreamSemver": "0.23.5",
    "version": "git-e10607b"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-java-orchard",
    "language": "java_orchard",
    "lastUpdated": "2026-11-15",
    "name": "JavaOrchard",
    "owners": [
      "grammar-orchard"
    ],
    "package": "github.com/grammar-orchard/tree-sitter-java-orchard",
    "sourceCommit": "9f1bf03ceb63be6dc1da6f5b594852932f1b46da",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.5.25.",
    "upstreamSemver": "0.5.25",
    "version": "git-9f1bf03"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-javadoc.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-javadoc",
    "language": "javadoc",
    "lastUpdated": "2026-12-14",
    "name": "Javadoc",
    "owners": [
      "rmuir"
    ],
    "package": "github.com/rmuir/tree-sitter-javadoc",
    "sourceCommit": "13287f1ea408d1f3a7f88b7fcc72c2b4e64e3e0f",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 0.3.1.",
    "upstreamSemver": "0.3.1",
    "version": "git-13287f1"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-javascript.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm",
        "queries/highlights-jsx.scm",
        "queries/highlights-params.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-javascript",
    "language": "javascript",
    "lastUpdated": "2025-09-15",
    "name": "JavaScript",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-javascript",
    "sourceCommit": "58404d8cf191d69f2674a8fd507bd5776f46cb11",
    "summary": "Real parser repo snapshot. highlights, tags queries. Latest release tag 0.25.0. Official tree-sitter repository.",
    "upstreamSemver": "0.25.0",
    "version": "git-58404d8"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-jinja",
    "language": "jinja",
    "lastUpdated": "2026-11-02",
    "name": "Jinja",
    "owners": [
      "cathaysia"
    ],
    "package": "github.com/cathaysia/tree-sitter-jinja",
    "sourceCommit": "v0.13.1",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected. Grammar path tree-sitter-jinja.",
    "upstreamSemver": null,
    "version": "git-v0.13.1"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-jinja2",
    "language": "jinja2",
    "lastUpdated": "2023-02-09",
    "name": "Jinja2",
    "owners": [
      "varpeti"
    ],
    "package": "github.com/varpeti/tree-sitter-jinja2",
    "sourceCommit": "a533cd3c33aea6acb0f9bf9a56f35dcfe6a8eb53",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-a533cd3"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-jinja-inline",
    "language": "jinja_inline",
    "lastUpdated": "2026-11-02",
    "name": "Jinja Inline",
    "owners": [
      "cathaysia"
    ],
    "package": "github.com/cathaysia/tree-sitter-jinja",
    "sourceCommit": "v0.13.1",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected. Grammar path tree-sitter-jinja_inline.",
    "upstreamSemver": null,
    "version": "git-v0.13.1"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-kareigu-jjdescription-jjdescription",
    "language": "jjdescription",
    "lastUpdated": "2025-02-20",
    "name": "Jjdescription",
    "owners": [
      "kareigu"
    ],
    "package": "github.com/kareigu/tree-sitter-jjdescription",
    "sourceCommit": "1613b8c85b6ead48464d73668f39910dcbb41911",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-1613b8c"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-ribru17-jjdescription-jjdescription",
    "language": "jjdescription",
    "lastUpdated": "2026-04-02",
    "name": "Jjdescription",
    "owners": [
      "ribru17"
    ],
    "package": "github.com/ribru17/tree-sitter-jjdescription",
    "sourceCommit": "v1.0.3",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-v1.0.3"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-jjrevset",
    "language": "jjrevset",
    "lastUpdated": "2025-07-10",
    "name": "Jjrevset",
    "owners": [
      "bryceberger"
    ],
    "package": "github.com/bryceberger/tree-sitter-jjrevset",
    "sourceCommit": "d9af23944b884ec528b505f41d81923bb3136a51",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-d9af239"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-jjtemplate",
    "language": "jjtemplate",
    "lastUpdated": "2025-07-10",
    "name": "Jjtemplate",
    "owners": [
      "bryceberger"
    ],
    "package": "github.com/bryceberger/tree-sitter-jjtemplate",
    "sourceCommit": "4313eda8ac31c60e550e3ad5841b100a0a686715",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-4313eda"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-flurie-jq-jq",
    "language": "jq",
    "lastUpdated": "2022-09-20",
    "name": "Jq",
    "owners": [
      "flurie"
    ],
    "package": "github.com/flurie/tree-sitter-jq",
    "sourceCommit": "13990f530e8e6709b7978503da9bc8701d366791",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-13990f5"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-nverno-jq-jq",
    "language": "jq",
    "lastUpdated": "2025-02-26",
    "name": "Jq",
    "owners": [
      "nverno"
    ],
    "package": "github.com/nverno/tree-sitter-jq",
    "sourceCommit": "1e139eba1fd3a9c34a36f0f0f47ed8b73c9b4636",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 1.0.2.",
    "upstreamSemver": "1.0.2",
    "version": "git-1e139eb"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-jsdoc.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-jsdoc",
    "language": "jsdoc",
    "lastUpdated": "2025-09-13",
    "name": "JSDoc",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-jsdoc",
    "sourceCommit": "658d18dcdddb75c760363faa4963427a7c6b52db",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.25.0. Official tree-sitter repository.",
    "upstreamSemver": "0.25.0",
    "version": "git-658d18d"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-json.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-konomanoasa-json-json",
    "language": "json",
    "lastUpdated": "2027-01-01",
    "name": "Json",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-json",
    "sourceCommit": "29fce6ca529ec2b524d447809ec2d833f62f3938",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.8.3.",
    "upstreamSemver": "0.8.3",
    "version": "git-29fce6c"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-json.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-tree-sitter-json-json",
    "language": "json",
    "lastUpdated": "2026-08-17",
    "name": "JSON",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-json",
    "sourceCommit": "254c42a6476413b776221e03982ac8ae159eeb72",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.24.8. Official tree-sitter repository.",
    "upstreamSemver": "0.24.8",
    "version": "git-254c42a"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-json5",
    "language": "json5",
    "lastUpdated": "2026-05-05",
    "name": "Json5",
    "owners": [
      "Joakker"
    ],
    "package": "github.com/Joakker/tree-sitter-json5",
    "sourceCommit": "248b8564567087d7866be76569b182f6dd7e14e9",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-248b856"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-json5-orchard",
    "language": "json5_orchard",
    "lastUpdated": "2026-10-29",
    "name": "Json5Orchard",
    "owners": [
      "grammar-orchard"
    ],
    "package": "github.com/grammar-orchard/tree-sitter-json5-orchard",
    "sourceCommit": "408e02b351a30192a7ed17fcaa3ac78a97b1a08e",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.1.1.",
    "upstreamSemver": "0.1.1",
    "version": "git-408e02b"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-jsonnet",
    "language": "jsonnet",
    "lastUpdated": "2024-08-15",
    "name": "Jsonnet",
    "owners": [
      "sourcegraph"
    ],
    "package": "github.com/sourcegraph/tree-sitter-jsonnet",
    "sourceCommit": "ddd075f1939aed8147b7aa67f042eda3fce22790",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-ddd075f"
  },
  {
    "id": "parser-tree-sitter-grammars-julia-julia",
    "name": "Julia",
    "language": "julia",
    "package": "github.com/tree-sitter-grammars/tree-sitter-julia",
    "version": "git-57e92af",
    "sourceCommit": "57e92af54eb2f94426d305fe746f49aa42c4b433",
    "lastUpdated": "2027-01-02",
    "upstreamSemver": "0.23.1",
    "abi": null,
    "owners": [
      "tree-sitter-grammars"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "artifacts": [
      {
        "kind": "source-archive",
        "format": "tar.gz"
      }
    ],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 0.23.1. Maintained in tree-sitter-grammars."
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-julia.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-tree-sitter-julia-julia",
    "language": "julia",
    "lastUpdated": "2025-11-08",
    "name": "Julia",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-julia",
    "sourceCommit": "e0f9dcd180fdcfcfa8d79a3531e11d99e79321d3",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 0.25.0. Official tree-sitter repository.",
    "upstreamSemver": "0.25.0",
    "version": "git-e0f9dcd"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries-src/highlights.scm"
      ],
      "injections": [
        "queries-src/injections.scm"
      ],
      "locals": [
        "queries-src/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-casey-just-just",
    "language": "just",
    "lastUpdated": "2026-03-25",
    "name": "Just",
    "owners": [
      "casey"
    ],
    "package": "github.com/casey/tree-sitter-just",
    "sourceCommit": "5685543a6e64f66335e25518c9ae8ffa1dae3d01",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 0.2.0.",
    "upstreamSemver": "0.2.0",
    "version": "git-5685543"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-poliorcetics-just-just",
    "language": "just",
    "lastUpdated": "2026-07-16",
    "name": "Just",
    "owners": [
      "poliorcetics"
    ],
    "package": "github.com/poliorcetics/tree-sitter-just",
    "sourceCommit": "00859eebfb774d371af174ea1e582d46e697b469",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-00859ee"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-kittycad-kcl-kcl",
    "language": "kcl",
    "lastUpdated": "2025-10-07",
    "name": "Kcl",
    "owners": [
      "KittyCAD"
    ],
    "package": "github.com/KittyCAD/tree-sitter-kcl",
    "sourceCommit": "8905e0bdbf5870b50bc3f24345f1af27746f42e8",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-8905e0b"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-kcl.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-kcl-lang-kcl-kcl",
    "language": "kcl",
    "lastUpdated": "2026-12-02",
    "name": "KCL",
    "owners": [
      "kcl-lang"
    ],
    "package": "github.com/kcl-lang/tree-sitter-kcl",
    "sourceCommit": "28e40b9df67f0f463dacccb65d0d0ed3721a4de2",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 0.2.0.",
    "upstreamSemver": "0.2.0",
    "version": "git-28e40b9"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-kconfig.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [
      "neovim"
    ],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-kconfig",
    "language": "kconfig",
    "lastUpdated": "2026-12-28",
    "name": "Kconfig",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-kconfig",
    "sourceCommit": "4776588e854c235bb15403cda49b2cf09c1927d0",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 1.3.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "1.3.0",
    "version": "git-4776588"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-kdl.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-kdl",
    "language": "kdl",
    "lastUpdated": "2026-12-28",
    "name": "KDL",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-kdl",
    "sourceCommit": "d3943eaa8c4d200e1cd16b3b933f69f69f84bb82",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 2.0.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "2.0.0",
    "version": "git-d3943ea"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-kitty",
    "language": "kitty",
    "lastUpdated": "2026-07-19",
    "name": "Kitty",
    "owners": [
      "OXY2DEV"
    ],
    "package": "github.com/OXY2DEV/tree-sitter-kitty",
    "sourceCommit": "0e3eca6e786356bd37b1633f5e8b5a1c864333c1",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-0e3eca6"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-klog",
    "language": "klog",
    "lastUpdated": "2026-01-10",
    "name": "Klog",
    "owners": [
      "Ansimorph"
    ],
    "package": "github.com/Ansimorph/tree-sitter-klog",
    "sourceCommit": "0b215fe75bdeb8368546e3cee36aca8c19212d06",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-0b215fe"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-koka-community-koka-koka",
    "language": "koka",
    "lastUpdated": "2025-07-31",
    "name": "Koka",
    "owners": [
      "koka-community"
    ],
    "package": "github.com/koka-community/tree-sitter-koka",
    "sourceCommit": "fd3b482274d6988349ba810ea5740e29153b1baf",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-fd3b482"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-mtoohey31-koka-koka",
    "language": "koka",
    "lastUpdated": "2025-07-26",
    "name": "Koka",
    "owners": [
      "mtoohey31"
    ],
    "package": "github.com/mtoohey31/tree-sitter-koka",
    "sourceCommit": "6dce132911ac375ac1a3591c868c47a2a84b30aa",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-6dce132"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-kos",
    "language": "kos",
    "lastUpdated": "2026-05-17",
    "name": "Kos",
    "owners": [
      "kos-lang"
    ],
    "package": "github.com/kos-lang/tree-sitter-kos",
    "sourceCommit": "a7338629da17c5246dc2129cd2a493a6ee59e922",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-a733862"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-kotlin.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [
      "neovim"
    ],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-fwcd-kotlin-kotlin",
    "language": "kotlin",
    "lastUpdated": "2026-10-31",
    "name": "Kotlin",
    "owners": [
      "fwcd"
    ],
    "package": "github.com/fwcd/tree-sitter-kotlin",
    "sourceCommit": "d6af96d2e23ef0a8ff5ab512864378cf08fba311",
    "summary": "Real parser repo snapshot. highlights, tags queries. Latest release tag 0.3.8.",
    "upstreamSemver": "0.3.8",
    "version": "git-d6af96d"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-kotlin.wasm"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-tree-sitter-grammars-kotlin-kotlin",
    "language": "kotlin",
    "lastUpdated": "2026-12-28",
    "name": "Kotlin",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-kotlin",
    "sourceCommit": "96e017a752d9f75a79ee64cc8cce4f299eb7f23b",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 1.2.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "1.2.0",
    "version": "git-96e017a"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-koto",
    "language": "koto",
    "lastUpdated": "2026-05-18",
    "name": "Koto",
    "owners": [
      "koto-lang"
    ],
    "package": "github.com/koto-lang/tree-sitter-koto",
    "sourceCommit": "e8d41cbaca867aa1b0213e1fc1caeaf593da7bf7",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-e8d41cb"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-kusto",
    "language": "kusto",
    "lastUpdated": "2023-11-03",
    "name": "Kusto",
    "owners": [
      "Willem-J-an"
    ],
    "package": "github.com/Willem-J-an/tree-sitter-kusto",
    "sourceCommit": "8353a1296607d6ba33db7c7e312226e5fc83e8ce",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-8353a12"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-lalrpop",
    "language": "lalrpop",
    "lastUpdated": "2026-01-18",
    "name": "Lalrpop",
    "owners": [
      "traxys"
    ],
    "package": "github.com/traxys/tree-sitter-lalrpop",
    "sourceCommit": "27b0f7bb55b4cabd8f01a933d9ee6a49dbfc2192",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 1.0.0.",
    "upstreamSemver": "1.0.0",
    "version": "git-27b0f7b"
  },
  {
    "abi": null,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-latex",
    "language": "latex",
    "lastUpdated": "2026-12-04",
    "name": "Latex",
    "owners": [
      "latex-lsp"
    ],
    "package": "github.com/latex-lsp/tree-sitter-latex",
    "sourceCommit": "1d8222213289185a99ca1098c4cd67742e4d71e6",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.6.0.",
    "upstreamSemver": "0.6.0",
    "version": "git-1d82222"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-ld",
    "language": "ld",
    "lastUpdated": "2024-04-12",
    "name": "Ld",
    "owners": [
      "mtoohey31"
    ],
    "package": "github.com/mtoohey31/tree-sitter-ld",
    "sourceCommit": "0e9695ae0ede47b8744a8e2ad44d4d40c5d4e4c9",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-0e9695a"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-ldif",
    "language": "ldif",
    "lastUpdated": "2023-05-27",
    "name": "Ldif",
    "owners": [
      "kkmp-dk"
    ],
    "package": "github.com/kkmp-dk/tree-sitter-ldif",
    "sourceCommit": "0a917207f65ba3e3acfa9cda16142ee39c4c1aaa",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-0a91720"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-julian-lean-lean",
    "language": "lean",
    "lastUpdated": "2026-12-23",
    "name": "Lean",
    "owners": [
      "Julian"
    ],
    "package": "github.com/Julian/tree-sitter-lean",
    "sourceCommit": "c7642ea8d749a4b03c836afeb339601426c9ab0b",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 0.2.0.",
    "upstreamSemver": "0.2.0",
    "version": "git-c7642ea"
  },
  {
    "abi": null,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-tree-sitter-grammars-lean-lean",
    "language": "lean",
    "lastUpdated": "2026-12-30",
    "name": "Lean",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-lean",
    "sourceCommit": "abde1ba2c73f701451975e009a08d3d283555632",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 0.2.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.2.0",
    "version": "git-abde1ba"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-ledger",
    "language": "ledger",
    "lastUpdated": "2026-09-25",
    "name": "Ledger",
    "owners": [
      "cbarrete"
    ],
    "package": "github.com/cbarrete/tree-sitter-ledger",
    "sourceCommit": "d5f3973cfe2d42f98819336ce6334ada75b7696f",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 1.0.0.",
    "upstreamSemver": "1.0.0",
    "version": "git-d5f3973"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-leo",
    "language": "leo",
    "lastUpdated": "2025-01-29",
    "name": "Leo",
    "owners": [
      "r001"
    ],
    "package": "github.com/r001/tree-sitter-leo",
    "sourceCommit": "6bc5564917edacd070afc4d33cf5e2e677831ea9",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-6bc5564"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-less",
    "language": "less",
    "lastUpdated": "2025-10-29",
    "name": "Less",
    "owners": [
      "jimliang"
    ],
    "package": "github.com/jimliang/tree-sitter-less",
    "sourceCommit": "e5ae6245f841b5778c79ac93b28fa4f56b679c5d",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-e5ae624"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-lilypond",
    "language": "lilypond",
    "lastUpdated": "2025-12-17",
    "name": "LilyPond",
    "owners": [
      "tristanperalta"
    ],
    "package": "github.com/tristanperalta/tree-sitter-lilypond",
    "sourceCommit": "0bb6c9475e45bd45bcd6143b8a11fba61bdff85d",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 1.0.0.",
    "upstreamSemver": "1.0.0",
    "version": "git-0bb6c94"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [
      "neovim"
    ],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-linkerscript",
    "language": "linkerscript",
    "lastUpdated": "2026-12-28",
    "name": "Linkerscript",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-linkerscript",
    "sourceCommit": "827f02d40fb2da27815d68bb6b9687aff543e6b5",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 1.0.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "1.0.0",
    "version": "git-827f02d"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-liquid",
    "language": "liquid",
    "lastUpdated": "2026-04-02",
    "name": "Liquid",
    "owners": [
      "hankthetank27"
    ],
    "package": "github.com/hankthetank27/tree-sitter-liquid",
    "sourceCommit": "e45dbac8c5fa95b1f0e00e7e0c04bc8855823391",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-e45dbac"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-liquidsoap",
    "language": "liquidsoap",
    "lastUpdated": "2026-11-29",
    "name": "Liquidsoap",
    "owners": [
      "savonet"
    ],
    "package": "github.com/savonet/tree-sitter-liquidsoap",
    "sourceCommit": "270e01c2b590b79d48955df1e02b8431ae9d5356",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 1.1.4.",
    "upstreamSemver": "1.1.4",
    "version": "git-270e01c"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "indents": [
        "queries/indents.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "indents",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-lispex",
    "language": "lispex",
    "lastUpdated": "2026-12-18",
    "name": "Lispex",
    "owners": [
      "studiohaze"
    ],
    "package": "github.com/studiohaze/tree-sitter-lispex",
    "sourceCommit": "5e2718c1783804ddb7e6f4c5eaa133cd577466b6",
    "summary": "Real parser repo snapshot. highlights, indents, injections, locals queries. Latest release tag 1.21.0.",
    "upstreamSemver": "1.21.0",
    "version": "git-5e2718c"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-llvm",
    "language": "llvm",
    "lastUpdated": "2025-08-22",
    "name": "Llvm",
    "owners": [
      "benwilliamgraham"
    ],
    "package": "github.com/benwilliamgraham/tree-sitter-llvm",
    "sourceCommit": "2914786ae6774d4c4e25a230f4afe16aa68fe1c1",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 1.1.0.",
    "upstreamSemver": "1.1.0",
    "version": "git-2914786"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-llvm-mir",
    "language": "llvm-mir",
    "lastUpdated": "2024-10-03",
    "name": "Llvm Mir",
    "owners": [
      "Flakebi"
    ],
    "package": "github.com/Flakebi/tree-sitter-llvm-mir",
    "sourceCommit": "d166ff8c5950f80b0a476956e7a0ad2f27c12505",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-d166ff8"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-log",
    "language": "log",
    "lastUpdated": "2023-11-26",
    "name": "Log",
    "owners": [
      "Tudyx"
    ],
    "package": "github.com/Tudyx/tree-sitter-log",
    "sourceCommit": "62cfe307e942af3417171243b599cc7deac5eab9",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-62cfe30"
  },
  {
    "abi": null,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-lpf",
    "language": "lpf",
    "lastUpdated": null,
    "name": "Lpf",
    "owners": [
      "TheZoq2"
    ],
    "package": "gitlab.com/TheZoq2/tree-sitter-lpf",
    "sourceCommit": "db7372e60c722ca7f12ab359e57e6bf7611ab126",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-db7372e"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-lua.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-konomanoasa-lua-lua",
    "language": "lua",
    "lastUpdated": "2027-01-01",
    "name": "Lua",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-lua",
    "sourceCommit": "1ae022576bd595659302f6fc64ccbb0d9352cf75",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.10.1.",
    "upstreamSemver": "0.10.1",
    "version": "git-1ae0225"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-lua.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-tree-sitter-grammars-lua-lua",
    "language": "lua",
    "lastUpdated": "2026-12-28",
    "name": "Lua",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-lua",
    "sourceCommit": "2eb7203be0ef826d96b097b9d144a5f0ddb71b15",
    "summary": "Real parser repo snapshot. highlights, injections, locals, tags queries. Latest release tag 0.5.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.5.0",
    "version": "git-2eb7203"
  },
  {
    "abi": null,
    "artifacts": [],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": false,
      "wasm": false
    },
    "id": "parser-lua-format-string",
    "language": "lua-format-string",
    "lastUpdated": null,
    "name": "Lua Format String",
    "owners": [
      "kpbaks"
    ],
    "package": "codeberg.org/kpbaks/tree-sitter-lua-format-string",
    "sourceCommit": "b667c8cab109df307e1b4d56b0b43f5c4a353533",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-b667c8c"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-luadoc",
    "language": "luadoc",
    "lastUpdated": "2026-12-28",
    "name": "Luadoc",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-luadoc",
    "sourceCommit": "b84cf3d64fc406ae155ba421bbcaf507b1e6f059",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 1.1.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "1.1.0",
    "version": "git-b84cf3d"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-luap",
    "language": "luap",
    "lastUpdated": "2026-12-28",
    "name": "LuaP",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-luap",
    "sourceCommit": "ccdc36e82e9fc2dc483320f4111f53f7162755f6",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 1.0.1. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "1.0.1",
    "version": "git-ccdc36e"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-luau.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-0hirume-luau-luau",
    "language": "luau",
    "lastUpdated": "2026-12-24",
    "name": "Luau",
    "owners": [
      "0hirume"
    ],
    "package": "github.com/0hirume/tree-sitter-luau",
    "sourceCommit": "b15ac60c154a000a1d7c228ee21e0cdf4be6738f",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 0.3.0.",
    "upstreamSemver": "0.3.0",
    "version": "git-b15ac60"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "helix-queries/highlights.scm"
      ],
      "injections": [
        "helix-queries/injections.scm"
      ],
      "locals": [
        "helix-queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-polychromatist-luau-luau",
    "language": "luau",
    "lastUpdated": "2025-12-08",
    "name": "Luau",
    "owners": [
      "polychromatist"
    ],
    "package": "github.com/polychromatist/tree-sitter-luau",
    "sourceCommit": "71b03e66b2c8dd04e0133c9b998a54a58f239ca4",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 0.3.0.",
    "upstreamSemver": "0.3.0",
    "version": "git-71b03e6"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-luau.wasm"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-tree-sitter-grammars-luau-luau",
    "language": "luau",
    "lastUpdated": "2026-12-28",
    "name": "Luau",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-luau",
    "sourceCommit": "8c7009de9cec5db2327ec70317104c3048027d2e",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 1.2.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "1.2.0",
    "version": "git-8c7009d"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-m68k",
    "language": "m68k",
    "lastUpdated": "2026-05-21",
    "name": "M68k",
    "owners": [
      "grahambates"
    ],
    "package": "github.com/grahambates/tree-sitter-m68k",
    "sourceCommit": "ab9f2ad96db56619d05a6474a52e3dbdd705a637",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-ab9f2ad"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-magik",
    "language": "magik",
    "lastUpdated": "2026-12-28",
    "name": "Magik",
    "owners": [
      "krn-robin"
    ],
    "package": "github.com/krn-robin/tree-sitter-magik",
    "sourceCommit": "e28af214329861d9accd92ad990ac3cfe0837570",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.0.1.",
    "upstreamSemver": "0.0.1",
    "version": "git-e28af21"
  },
  {
    "abi": null,
    "artifacts": [],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": false,
      "wasm": false
    },
    "id": "parser-ficd-mail-mail",
    "language": "mail",
    "lastUpdated": null,
    "name": "Mail",
    "owners": [
      "ficd"
    ],
    "package": "codeberg.org/ficd/tree-sitter-mail",
    "sourceCommit": "5eddbfdbec4c893182c79047499901c196332e78",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-5eddbfd"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-stevenxxiu-mail-mail",
    "language": "mail",
    "lastUpdated": "2026-02-11",
    "name": "Mail",
    "owners": [
      "stevenxxiu"
    ],
    "package": "github.com/stevenxxiu/tree-sitter-mail",
    "sourceCommit": "8d2905d06a15586652c3a73387b4170424201e1a",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-8d2905d"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-mailmap.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-mailmap",
    "language": "mailmap",
    "lastUpdated": "2027-01-01",
    "name": "Mailmap",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-mailmap",
    "sourceCommit": "6438c6d66bce25c83a7a9e836125e9212b220c07",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.8.3.",
    "upstreamSemver": "0.8.3",
    "version": "git-6438c6d"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-alemuller-make-make",
    "language": "make",
    "lastUpdated": "2021-12-16",
    "name": "Make",
    "owners": [
      "alemuller"
    ],
    "package": "github.com/alemuller/tree-sitter-make",
    "sourceCommit": "a4b9187417d6be349ee5fd4b6e77b4172c6827dd",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-a4b9187"
  },
  {
    "id": "parser-konomanoasa-make-make",
    "name": "Make",
    "language": "make",
    "package": "github.com/konomanoasa/tree-sitter-make",
    "version": "git-3f034f1",
    "sourceCommit": "3f034f1e2f726f6691a70b64fdf499d4b421fb4e",
    "lastUpdated": "2027-01-02",
    "upstreamSemver": "0.5.0",
    "abi": 15,
    "owners": [
      "konomanoasa"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "artifacts": [
      {
        "kind": "source-archive",
        "format": "tar.gz"
      },
      {
        "kind": "release-asset",
        "format": "wasm",
        "name": "tree-sitter-make.wasm"
      }
    ],
    "bundledQueryKinds": [
      "highlights"
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.5.0."
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-make.wasm"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-tree-sitter-grammars-make-make",
    "language": "make",
    "lastUpdated": "2026-12-28",
    "name": "Make",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-make",
    "sourceCommit": "b96175ccd8f5419a1b781db4551b19bce7540f5a",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 1.1.1. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "1.1.1",
    "version": "git-b96175c"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-markdoc",
    "language": "markdoc",
    "lastUpdated": "2024-10-06",
    "name": "Markdoc",
    "owners": [
      "mohitsinghs"
    ],
    "package": "github.com/mohitsinghs/tree-sitter-markdoc",
    "sourceCommit": "e4211fe541a13350275e4684de79adfebe9a91f8",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-e4211fe"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-markdown.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-konomanoasa-markdown-markdown",
    "language": "markdown",
    "lastUpdated": "2027-01-01",
    "name": "Markdown",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-markdown",
    "sourceCommit": "d86aeb8a127ee5f53f7f33736ffc1b5cbbd5c4e0",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.5.3.",
    "upstreamSemver": "0.5.3",
    "version": "git-d86aeb8"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-markdown.wasm"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-markdown_inline.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "tree-sitter-markdown/queries/highlights.scm"
      ],
      "injections": [
        "tree-sitter-markdown/queries/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-tree-sitter-grammars-markdown-markdown",
    "language": "markdown",
    "lastUpdated": "2026-12-28",
    "name": "Markdown",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-markdown",
    "sourceCommit": "a17750cc77a990ed1995a148dc1fc32acc6929eb",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 0.5.4. Maintained in tree-sitter-grammars. Grammar path tree-sitter-markdown.",
    "upstreamSemver": "0.5.4",
    "version": "git-a17750c"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-markdown.wasm"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-markdown_inline.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "tree-sitter-markdown-inline/queries/highlights.scm"
      ],
      "injections": [
        "tree-sitter-markdown-inline/queries/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-markdown-inline",
    "language": "markdown_inline",
    "lastUpdated": "2026-12-28",
    "name": "MarkdownInline",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-markdown",
    "sourceCommit": "a17750cc77a990ed1995a148dc1fc32acc6929eb",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 0.5.4. Maintained in tree-sitter-grammars. Grammar path tree-sitter-markdown-inline.",
    "upstreamSemver": "0.5.4",
    "version": "git-a17750c"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-mathjax.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-mathjax",
    "language": "mathjax",
    "lastUpdated": "2027-01-01",
    "name": "Mathjax",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-mathjax",
    "sourceCommit": "026a8fcffdedf8a8e24dfe38e5d503e0dcfac92b",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.4.0.",
    "upstreamSemver": "0.4.0",
    "version": "git-026a8fc"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/neovim/highlights.scm"
      ]
    },
    "bundledQueryEditors": [
      "neovim"
    ],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-matlab",
    "language": "matlab",
    "lastUpdated": "2026-12-25",
    "name": "Matlab",
    "owners": [
      "acristoffers"
    ],
    "package": "github.com/acristoffers/tree-sitter-matlab",
    "sourceCommit": "057bdcc339a102c17e6fe33573e098fa46ffd49e",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 1.3.6.",
    "upstreamSemver": "1.3.6",
    "version": "git-057bdcc"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-mcfunction.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/mcfunction/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-mcfunction",
    "language": "mcfunction",
    "lastUpdated": "2026-05-29",
    "name": "MCFunction",
    "owners": [
      "bbfh-dev"
    ],
    "package": "github.com/bbfh-dev/tree-sitter-mcfunction",
    "sourceCommit": "d96ad2794d2f3b21f146e3203546ab5776874dac",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.4.0.",
    "upstreamSemver": "0.4.0",
    "version": "git-d96ad27"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-menhir",
    "language": "menhir",
    "lastUpdated": "2026-11-04",
    "name": "Menhir",
    "owners": [
      "tmcgilchrist"
    ],
    "package": "github.com/tmcgilchrist/tree-sitter-menhir",
    "sourceCommit": "v0.6.1",
    "summary": "Pinned in nvim-treesitter. highlights, injections queries.",
    "upstreamSemver": null,
    "version": "git-v0.6.1"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-mermaid",
    "language": "mermaid",
    "lastUpdated": "2022-04-02",
    "name": "Mermaid",
    "owners": [
      "monaqa"
    ],
    "package": "github.com/monaqa/tree-sitter-mermaid",
    "sourceCommit": "d787c66276e7e95899230539f556e8b83ee16f6d",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-d787c66"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-meson",
    "language": "meson",
    "lastUpdated": "2026-12-28",
    "name": "Meson",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-meson",
    "sourceCommit": "6142ade1993c5ba4f4eaea28a58d08056177063c",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 1.3.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "1.3.0",
    "version": "git-6142ade"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-metal",
    "language": "metal",
    "lastUpdated": "2026-12-03",
    "name": "Metal",
    "owners": [
      "Jack-Adam-Mwanzo"
    ],
    "package": "github.com/Jack-Adam-Mwanzo/tree-sitter-metal",
    "sourceCommit": "53f57c1dce930e14d67b3dd3bea23827ea341a2e",
    "summary": "Real parser repo snapshot. highlights, injections, tags queries. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-53f57c1"
  },
  {
    "abi": null,
    "artifacts": [],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": false,
      "wasm": false
    },
    "id": "parser-metamath",
    "language": "metamath",
    "lastUpdated": null,
    "name": "Metamath",
    "owners": [
      "~m4dh0rs3"
    ],
    "package": "git.sr.ht/~m4dh0rs3/tree-sitter-metamath",
    "sourceCommit": "d6a57b0ddb4feba4a88f8cbb2f497b718e0c5c1d",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-d6a57b0"
  },
  {
    "id": "parser-mlir",
    "name": "Mlir",
    "language": "mlir",
    "package": "github.com/artagnon/tree-sitter-mlir",
    "version": "git-f789007",
    "sourceCommit": "f7890078a923a3693cfca3cc31bec11bf2672a09",
    "lastUpdated": "2027-01-01",
    "upstreamSemver": "0.0.1",
    "abi": 15,
    "owners": [
      "artagnon"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "artifacts": [
      {
        "kind": "source-archive",
        "format": "tar.gz"
      }
    ],
    "bundledQueryKinds": [
      "highlights",
      "locals"
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "summary": "Real parser repo snapshot. highlights, locals queries. Latest release tag 0.0.1."
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-mojo",
    "language": "mojo",
    "lastUpdated": "2024-05-12",
    "name": "Mojo",
    "owners": [
      "lsh"
    ],
    "package": "github.com/lsh/tree-sitter-mojo",
    "sourceCommit": "3d7c53b8038f9ebbb57cd2e61296180aa5c1cf64",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-3d7c53b"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-moonbit",
    "language": "moonbit",
    "lastUpdated": "2026-04-28",
    "name": "Moonbit",
    "owners": [
      "moonbitlang"
    ],
    "package": "github.com/moonbitlang/tree-sitter-moonbit",
    "sourceCommit": "36191d7fe4ec4298c8c1f251af6a82939f8e9a67",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-36191d7"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-move",
    "language": "move",
    "lastUpdated": "2024-03-22",
    "name": "Move",
    "owners": [
      "tzakian"
    ],
    "package": "github.com/tzakian/tree-sitter-move",
    "sourceCommit": "8bc0d1692caa8763fef54d48068238d9bf3c0264",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-8bc0d16"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-muttrc",
    "language": "muttrc",
    "lastUpdated": "2026-11-18",
    "name": "Muttrc",
    "owners": [
      "neomutt"
    ],
    "package": "github.com/neomutt/tree-sitter-muttrc",
    "sourceCommit": "784363b43f36b51679250ba48ec3bddf5d7b1b96",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.1.4.",
    "upstreamSemver": "0.1.4",
    "version": "git-784363b"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-nasm",
    "language": "nasm",
    "lastUpdated": "2024-05-03",
    "name": "Nasm",
    "owners": [
      "naclsn"
    ],
    "package": "github.com/naclsn/tree-sitter-nasm",
    "sourceCommit": "570f3d7be01fffc751237f4cfcf52d04e20532d1",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-570f3d7"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-nearley",
    "language": "nearley",
    "lastUpdated": "2025-09-24",
    "name": "Nearley",
    "owners": [
      "mi2ebi"
    ],
    "package": "github.com/mi2ebi/tree-sitter-nearley",
    "sourceCommit": "12d01113e194c8e83f6341aab8c2a5f21db9cac9",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-12d0111"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-opa-oz-nginx-nginx",
    "language": "nginx",
    "lastUpdated": "2026-08-30",
    "name": "NginX",
    "owners": [
      "opa-oz"
    ],
    "package": "github.com/opa-oz/tree-sitter-nginx",
    "sourceCommit": "7cdf006ed1addef698fc680ae31721950f85e5e9",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 1.0.1.",
    "upstreamSemver": "1.0.1",
    "version": "git-7cdf006"
  },
  {
    "abi": null,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-joncoole-nginx-nginx",
    "language": "nginx",
    "lastUpdated": null,
    "name": "Nginx",
    "owners": [
      "joncoole"
    ],
    "package": "gitlab.com/joncoole/tree-sitter-nginx",
    "sourceCommit": "f6d13cf6281b25f2ce342a49a41a10a0381e00f0",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-f6d13cf"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-nickel",
    "language": "nickel",
    "lastUpdated": "2026-12-10",
    "name": "Nickel",
    "owners": [
      "nickel-lang"
    ],
    "package": "github.com/nickel-lang/tree-sitter-nickel",
    "sourceCommit": "993603d47173b0b6098f92a4d6a89505f719fec2",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.6.0.",
    "upstreamSemver": "0.6.0",
    "version": "git-993603d"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-nim",
    "language": "nim",
    "lastUpdated": "2026-07-03",
    "name": "Nim",
    "owners": [
      "alaviss"
    ],
    "package": "github.com/alaviss/tree-sitter-nim",
    "sourceCommit": "ac72ba30d16edf0be021588a9301ede4accd6cf4",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.6.2.",
    "upstreamSemver": "0.6.2",
    "version": "git-ac72ba3"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-nim-format-string",
    "language": "nim_format_string",
    "lastUpdated": "2023-10-21",
    "name": "Nim Format String",
    "owners": [
      "aMOPel"
    ],
    "package": "github.com/aMOPel/tree-sitter-nim-format-string",
    "sourceCommit": "d45f75022d147cda056e98bfba68222c9c8eca3a",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-d45f750"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-ninja",
    "language": "ninja",
    "lastUpdated": "2022-01-07",
    "name": "Ninja",
    "owners": [
      "alemuller"
    ],
    "package": "github.com/alemuller/tree-sitter-ninja",
    "sourceCommit": "0a95cfdc0745b6ae82f60d3a339b37f19b7b9267",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-0a95cfd"
  },
  {
    "id": "parser-nix-community-nix-nix",
    "name": "Nix",
    "language": "nix",
    "package": "github.com/nix-community/tree-sitter-nix",
    "version": "git-962f63a",
    "sourceCommit": "962f63aa00c60182c666d2c5375b9950c740bc45",
    "lastUpdated": "2027-01-01",
    "upstreamSemver": "0.3.0",
    "abi": 15,
    "owners": [
      "nix-community"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "artifacts": [
      {
        "kind": "source-archive",
        "format": "tar.gz"
      }
    ],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "bundledQueries": {
      "tags": [
        "queries/tags.scm"
      ],
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "summary": "Real parser repo snapshot. highlights, tags queries. Latest release tag 0.3.0."
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-numtide-nix-nix",
    "language": "nix",
    "lastUpdated": "2026-05-20",
    "name": "Nix",
    "owners": [
      "numtide"
    ],
    "package": "github.com/numtide/tree-sitter-nix",
    "sourceCommit": "70f34e95e30b7ebcc40815d4385d68576c4a15cd",
    "summary": "Pinned in Helix. highlights, tags queries.",
    "upstreamSemver": null,
    "version": "git-70f34e9"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-nlua",
    "language": "nlua",
    "lastUpdated": "2024-10-23",
    "name": "Nlua",
    "owners": [
      "tjdevries"
    ],
    "package": "github.com/tjdevries/tree-sitter-lua",
    "sourceCommit": "4932594a24f04e4ccf046919bc354272841b0077",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 1.0.0.",
    "upstreamSemver": "1.0.0",
    "version": "git-4932594"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-noir",
    "language": "noir",
    "lastUpdated": "2026-03-25",
    "name": "Noir",
    "owners": [
      "hhamud"
    ],
    "package": "github.com/hhamud/tree-sitter-noir",
    "sourceCommit": "89cc4dbbfbc4ab3fadf75bf8f5c54d6a5f8ce682",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 1.0.1.",
    "upstreamSemver": "1.0.1",
    "version": "git-89cc4db"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-npmrc.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-npmrc",
    "language": "npmrc",
    "lastUpdated": "2027-01-01",
    "name": "Npmrc",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-npmrc",
    "sourceCommit": "99c90fd27e3d05925b1c5585a88c7b487370d729",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.5.3.",
    "upstreamSemver": "0.5.3",
    "version": "git-99c90fd"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-nqc",
    "language": "nqc",
    "lastUpdated": "2026-12-28",
    "name": "NQC",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-nqc",
    "sourceCommit": "6b55b074588983896460faa3f7a5dcdf17812a89",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 1.0.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "1.0.0",
    "version": "git-6b55b07"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/nu/highlights.scm"
      ],
      "injections": [
        "queries/nu/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-fdncred-nu-nu",
    "language": "nu",
    "lastUpdated": "2026-11-11",
    "name": "Nu",
    "owners": [
      "fdncred"
    ],
    "package": "github.com/fdncred/tree-sitter-nu",
    "sourceCommit": "0c3f6dfbc30d7713dcbb15b10954f2dee86ef63c",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 0.0.1.",
    "upstreamSemver": "0.0.1",
    "version": "git-0c3f6df"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/nu/highlights.scm"
      ],
      "injections": [
        "queries/nu/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-nushell-nu-nu",
    "language": "nu",
    "lastUpdated": "2026-12-13",
    "name": "Nu",
    "owners": [
      "nushell"
    ],
    "package": "github.com/nushell/tree-sitter-nu",
    "sourceCommit": "99817023fe9be1c56d1723112b757a9aa6217f3c",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 0.0.1.",
    "upstreamSemver": "0.0.1",
    "version": "git-9981702"
  },
  {
    "abi": null,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-objc.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-objc",
    "language": "objc",
    "lastUpdated": "2026-12-30",
    "name": "Objc",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-objc",
    "sourceCommit": "fbf8cb254f5ef8c7686f9881807f08d42d262074",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 3.0.2. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "3.0.2",
    "version": "git-fbf8cb2"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-objdump",
    "language": "objdump",
    "lastUpdated": "2023-11-14",
    "name": "Objdump",
    "owners": [
      "ColinKennedy"
    ],
    "package": "github.com/ColinKennedy/tree-sitter-objdump",
    "sourceCommit": "28d3b2e25a0b1881d1b47ed1924ca276c7003d45",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-28d3b2e"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-ocaml.wasm"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-ocaml_interface.wasm"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-ocaml_type.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "grammars/ocaml/queries/highlights.scm"
      ],
      "locals": [
        "grammars/ocaml/queries/locals.scm"
      ],
      "tags": [
        "grammars/ocaml/queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "locals",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-ocaml",
    "language": "ocaml",
    "lastUpdated": "2026-12-28",
    "name": "OCaml",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-ocaml",
    "sourceCommit": "a1e3f86955c513cf6237c2d21c944414e9497bf2",
    "summary": "Real parser repo snapshot. highlights, locals, tags queries. Latest release tag 0.26.0. Official tree-sitter repository. Grammar path grammars/ocaml.",
    "upstreamSemver": "0.26.0",
    "version": "git-a1e3f86"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-ocaml.wasm"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-ocaml_interface.wasm"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-ocaml_type.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "grammars/interface/queries/highlights.scm"
      ],
      "locals": [
        "grammars/interface/queries/locals.scm"
      ],
      "tags": [
        "grammars/interface/queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "locals",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-ocaml-interface",
    "language": "ocaml_interface",
    "lastUpdated": "2026-12-28",
    "name": "OCamlInterface",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-ocaml",
    "sourceCommit": "a1e3f86955c513cf6237c2d21c944414e9497bf2",
    "summary": "Real parser repo snapshot. highlights, locals, tags queries. Latest release tag 0.26.0. Official tree-sitter repository. Grammar path grammars/interface.",
    "upstreamSemver": "0.26.0",
    "version": "git-a1e3f86"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-ocaml.wasm"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-ocaml_interface.wasm"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-ocaml_type.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "grammars/type/queries/highlights.scm"
      ],
      "locals": [
        "grammars/type/queries/locals.scm"
      ],
      "tags": [
        "grammars/type/queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "locals",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-ocaml-type",
    "language": "ocaml_type",
    "lastUpdated": "2026-12-28",
    "name": "OCamlType",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-ocaml",
    "sourceCommit": "a1e3f86955c513cf6237c2d21c944414e9497bf2",
    "summary": "Real parser repo snapshot. highlights, locals, tags queries. Latest release tag 0.26.0. Official tree-sitter repository. Grammar path grammars/type.",
    "upstreamSemver": "0.26.0",
    "version": "git-a1e3f86"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-ocamllex.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-ocamllex",
    "language": "ocamllex",
    "lastUpdated": "2026-09-19",
    "name": "OCamllex",
    "owners": [
      "314eter"
    ],
    "package": "github.com/314eter/tree-sitter-ocamllex",
    "sourceCommit": "64d543e98b4092e2efe5d0c93d78ff4db9cbff39",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 0.25.0.",
    "upstreamSemver": "0.25.0",
    "version": "git-64d543e"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-odin.wasm"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-odin",
    "language": "odin",
    "lastUpdated": "2026-12-30",
    "name": "Odin",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-odin",
    "sourceCommit": "5137c097d4817df3117165d8691eef81ad7b4bcd",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 2.0.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "2.0.0",
    "version": "git-5137c09"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-ohm",
    "language": "ohm",
    "lastUpdated": "2026-12-10",
    "name": "Ohm",
    "owners": [
      "novusnota"
    ],
    "package": "github.com/novusnota/tree-sitter-ohm",
    "sourceCommit": "9b24a72929be9b587d487f765bb44f5aa77cdbb2",
    "summary": "Real parser repo snapshot. highlights, injections, locals, tags queries. Latest release tag 17.1.0.",
    "upstreamSemver": "17.1.0",
    "version": "git-9b24a72"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-opencl",
    "language": "opencl",
    "lastUpdated": "2023-03-30",
    "name": "Opencl",
    "owners": [
      "lefp"
    ],
    "package": "github.com/lefp/tree-sitter-opencl",
    "sourceCommit": "8e1d24a57066b3cd1bb9685bbc1ca9de5c1b78fb",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-8e1d24a"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-openscad",
    "language": "openscad",
    "lastUpdated": "2026-03-21",
    "name": "Openscad",
    "owners": [
      "openscad"
    ],
    "package": "github.com/openscad/tree-sitter-openscad",
    "sourceCommit": "4c36a4fb569688c97cfa28090031e039a6079244",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-4c36a4f"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-org",
    "language": "org",
    "lastUpdated": "2022-08-16",
    "name": "Org",
    "owners": [
      "emiasims"
    ],
    "package": "github.com/emiasims/tree-sitter-org",
    "sourceCommit": "698bb1a34331e68f83fc24bdd1b6f97016bb30de",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-698bb1a"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-p",
    "language": "p",
    "lastUpdated": "2026-06-18",
    "name": "P",
    "owners": [
      "battesonb"
    ],
    "package": "github.com/battesonb/tree-sitter-p",
    "sourceCommit": "701dcc1c72f425f78bc128d2b8031686a60ae058",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-701dcc1"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-pascal",
    "language": "pascal",
    "lastUpdated": "2026-12-14",
    "name": "Pascal",
    "owners": [
      "Isopod"
    ],
    "package": "github.com/Isopod/tree-sitter-pascal",
    "sourceCommit": "576a5c2d1817ae4737e7159e72052eba9f0c6d82",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.10.3.",
    "upstreamSemver": "0.10.3",
    "version": "git-576a5c2"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-passwd",
    "language": "passwd",
    "lastUpdated": "2022-12-01",
    "name": "Passwd",
    "owners": [
      "ath3"
    ],
    "package": "github.com/ath3/tree-sitter-passwd",
    "sourceCommit": "20239395eacdc2e0923a7e5683ad3605aee7b716",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-2023939"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-pbxproj.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-pbxproj",
    "language": "pbxproj",
    "lastUpdated": "2027-01-01",
    "name": "Pbxproj",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-pbxproj",
    "sourceCommit": "700637d578b5e56443ebb73cbf33e71874162576",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.6.2.",
    "upstreamSemver": "0.6.2",
    "version": "git-700637d"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-mtoohey31-pem-pem",
    "language": "pem",
    "lastUpdated": "2023-02-05",
    "name": "Pem",
    "owners": [
      "mtoohey31"
    ],
    "package": "github.com/mtoohey31/tree-sitter-pem",
    "sourceCommit": "62842ea106ff66876f9af4cccdf87913d1ed912e",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-62842ea"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-tree-sitter-grammars-pem-pem",
    "language": "pem",
    "lastUpdated": "2026-12-28",
    "name": "PEM",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-pem",
    "sourceCommit": "e4687f12f35fc12d3425d673066646ec6cb86c1d",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.3.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.3.0",
    "version": "git-e4687f1"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-penrose",
    "language": "penrose",
    "lastUpdated": "2026-01-26",
    "name": "Penrose",
    "owners": [
      "klukaszek"
    ],
    "package": "github.com/klukaszek/tree-sitter-penrose",
    "sourceCommit": "d9368ff7f743b2ac2145a3342db13b1ad950cba5",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-d9368ff"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-ganezdragon-perl-perl",
    "language": "perl",
    "lastUpdated": "2026-12-22",
    "name": "Perl",
    "owners": [
      "ganezdragon"
    ],
    "package": "github.com/ganezdragon/tree-sitter-perl",
    "sourceCommit": "006507342585f527b52c51a855a074c5e6cd3b01",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 1.1.1.",
    "upstreamSemver": "1.1.1",
    "version": "git-0065073"
  },
  {
    "abi": null,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-perl.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [
      "neovim"
    ],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-tree-sitter-perl-perl-perl",
    "language": "perl",
    "lastUpdated": "2026-12-20",
    "name": "Perl",
    "owners": [
      "tree-sitter-perl"
    ],
    "package": "github.com/tree-sitter-perl/tree-sitter-perl",
    "sourceCommit": "5298c166808f680500070244d50df47c7d6144da",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 2.1.4.",
    "upstreamSemver": "2.1.4",
    "version": "git-5298c16"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-pest",
    "language": "pest",
    "lastUpdated": "2025-10-06",
    "name": "Pest",
    "owners": [
      "pest-parser"
    ],
    "package": "github.com/pest-parser/tree-sitter-pest",
    "sourceCommit": "c19629a0c50e6ca2485c3b154b1dde841a08d169",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-c19629a"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-pgn",
    "language": "pgn",
    "lastUpdated": "2026-10-26",
    "name": "Pgn",
    "owners": [
      "rolandwalker"
    ],
    "package": "github.com/rolandwalker/tree-sitter-pgn",
    "sourceCommit": "85fb5a2f09dbd70b0028c04c4177d2e20979211e",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 1.4.3.",
    "upstreamSemver": "1.4.3",
    "version": "git-85fb5a2"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-php.wasm"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-php_only.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "php/queries/highlights.scm"
      ],
      "injections": [
        "php/queries/injections.scm",
        "php/queries/injections-text.scm"
      ],
      "tags": [
        "php/queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-php",
    "language": "php",
    "lastUpdated": "2026-12-29",
    "name": "PHP",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-php",
    "sourceCommit": "fe440b9e14feb12e63498e8287f4910d7009e0ae",
    "summary": "Real parser repo snapshot. highlights, injections, tags queries. Latest release tag 0.26.0. Official tree-sitter repository. Grammar path php.",
    "upstreamSemver": "0.26.0",
    "version": "git-fe440b9"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-php.wasm"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-php_only.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "php_only/queries/highlights.scm"
      ],
      "injections": [
        "php_only/queries/injections.scm"
      ],
      "tags": [
        "php_only/queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-php-only",
    "language": "php_only",
    "lastUpdated": "2026-12-29",
    "name": "PHP_Only",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-php",
    "sourceCommit": "fe440b9e14feb12e63498e8287f4910d7009e0ae",
    "summary": "Real parser repo snapshot. highlights, injections, tags queries. Latest release tag 0.26.0. Official tree-sitter repository. Grammar path php_only.",
    "upstreamSemver": "0.26.0",
    "version": "git-fe440b9"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-phpdoc",
    "language": "phpdoc",
    "lastUpdated": "2025-12-17",
    "name": "Phpdoc",
    "owners": [
      "claytonrcarter"
    ],
    "package": "github.com/claytonrcarter/tree-sitter-phpdoc",
    "sourceCommit": "12d50307e6c02e5f4f876fa6cf2edea1f7808c0d",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-12d5030"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-picat",
    "language": "picat",
    "lastUpdated": "2026-01-28",
    "name": "Picat",
    "owners": [
      "DLR-FT"
    ],
    "package": "github.com/DLR-FT/tree-sitter-picat",
    "sourceCommit": "ecb6b07d280f2cef8214bc4b999ad83ac1d9205c",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-ecb6b07"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-pioasm",
    "language": "pioasm",
    "lastUpdated": "2024-10-12",
    "name": "Pioasm",
    "owners": [
      "leo60228"
    ],
    "package": "github.com/leo60228/tree-sitter-pioasm",
    "sourceCommit": "afece58efdb30440bddd151ef1347fa8d6f744a9",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 1.0.0.",
    "upstreamSemver": "1.0.0",
    "version": "git-afece58"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-pkgconf.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-pkgconf",
    "language": "pkgconf",
    "lastUpdated": "2027-01-01",
    "name": "Pkgconf",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-pkgconf",
    "sourceCommit": "c360470c7e54c5a81097c297a1ba6c856fadda1b",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.3.5.",
    "upstreamSemver": "0.3.5",
    "version": "git-c360470"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-pkl",
    "language": "pkl",
    "lastUpdated": "2026-11-05",
    "name": "Pkl",
    "owners": [
      "apple"
    ],
    "package": "github.com/apple/tree-sitter-pkl",
    "sourceCommit": "438dc0ddd3785ffa4d173a91fa956e193957d022",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 0.22.0.",
    "upstreamSemver": "0.22.0",
    "version": "git-438dc0d"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-plsql",
    "language": "plsql",
    "lastUpdated": "2026-12-26",
    "name": "PlSql",
    "owners": [
      "njank"
    ],
    "package": "github.com/njank/tree-sitter-plsql",
    "sourceCommit": "c22a1beb528690ead578d0e80c32486d084371f0",
    "summary": "Real parser repo snapshot. highlights, injections, locals, tags queries. Latest release tag 0.1.1.",
    "upstreamSemver": "0.1.1",
    "version": "git-c22a1be"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-plum",
    "language": "plum",
    "lastUpdated": "2026-12-15",
    "name": "Plum",
    "owners": [
      "plumlang"
    ],
    "package": "github.com/plumlang/tree-sitter-plum",
    "sourceCommit": "7a39b7124402d713caf78c2775b7476ffa834d57",
    "summary": "Real parser repo snapshot. highlights, injections, locals, tags queries. Latest release tag 1.0.2.",
    "upstreamSemver": "1.0.2",
    "version": "git-7a39b71"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-po",
    "language": "po",
    "lastUpdated": "2026-12-28",
    "name": "PO",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-po",
    "sourceCommit": "c817fb7e7705d3228cdb70991d8839f727afd2b1",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 0.0.1. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.0.1",
    "version": "git-c817fb7"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-po-orchard",
    "language": "po_orchard",
    "lastUpdated": "2026-10-29",
    "name": "PoOrchard",
    "owners": [
      "grammar-orchard"
    ],
    "package": "github.com/grammar-orchard/tree-sitter-po-orchard",
    "sourceCommit": "e1d68d80d3bf6aa12019e941102ab3d1312bf9e0",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.3.1.",
    "upstreamSemver": "0.3.1",
    "version": "git-e1d68d8"
  },
  {
    "abi": null,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-pod.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-pod",
    "language": "pod",
    "lastUpdated": "2026-12-20",
    "name": "Pod",
    "owners": [
      "tree-sitter-perl"
    ],
    "package": "github.com/tree-sitter-perl/tree-sitter-pod",
    "sourceCommit": "554dfcab10cc5864053e2fc1e7893d8e8d3dc9b3",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 1.1.0.",
    "upstreamSemver": "1.1.0",
    "version": "git-554dfca"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-poe_filter.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-poe-filter",
    "language": "poe_filter",
    "lastUpdated": "2026-12-28",
    "name": "PoEFilter",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-poe-filter",
    "sourceCommit": "35e76c088bff92eafcd7e07400a50a001ffc24b8",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.4.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.4.0",
    "version": "git-35e76c0"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [
      "neovim"
    ],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-pony",
    "language": "pony",
    "lastUpdated": "2026-12-28",
    "name": "Pony",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-pony",
    "sourceCommit": "222ee20cd1d8dc08fc07a5309137181f26f110b6",
    "summary": "Real parser repo snapshot. highlights, injections, locals, tags queries. Latest release tag 1.0.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "1.0.0",
    "version": "git-222ee20"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-ponylang",
    "language": "ponylang",
    "lastUpdated": "2023-01-05",
    "name": "Ponylang",
    "owners": [
      "mfelsche"
    ],
    "package": "github.com/mfelsche/tree-sitter-ponylang",
    "sourceCommit": "ef66b151bc2604f431b5668fcec4747db4290e11",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-ef66b15"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-posix-awk.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-posix-awk",
    "language": "posix_awk",
    "lastUpdated": "2027-01-01",
    "name": "Posix Awk",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-posix-awk",
    "sourceCommit": "27431554249a431b4b0a32f7b56ec7df09ac34c6",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.28.1.",
    "upstreamSemver": "0.28.1",
    "version": "git-2743155"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-posix-sed-ere.wasm"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-posix-sed.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-posix-sed",
    "language": "posix_sed",
    "lastUpdated": "2027-01-01",
    "name": "Posix Sed",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-posix-sed",
    "sourceCommit": "1033a647546db5149a08c6a83b05fc0b6d786891",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.12.2.",
    "upstreamSemver": "0.12.2",
    "version": "git-1033a64"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-posix-sed-ere.wasm"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-posix-sed.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "posix_sed_ere/queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-posix-sed-ere",
    "language": "posix_sed_ere",
    "lastUpdated": "2027-01-01",
    "name": "Posix Sed Ere",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-posix-sed",
    "sourceCommit": "1033a647546db5149a08c6a83b05fc0b6d786891",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.12.2. Grammar path posix_sed_ere.",
    "upstreamSemver": "0.12.2",
    "version": "git-1033a64"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "folds": [
        "queries/folds.scm"
      ],
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "folds",
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-airbus-cert-powershell-powershell",
    "language": "powershell",
    "lastUpdated": "2026-10-28",
    "name": "Powershell",
    "owners": [
      "airbus-cert"
    ],
    "package": "github.com/airbus-cert/tree-sitter-powershell",
    "sourceCommit": "65ea6919e816a7ac142acec7ee72757f89db8439",
    "summary": "Real parser repo snapshot. folds, highlights queries. Latest release tag 0.26.6.",
    "upstreamSemver": "0.26.6",
    "version": "git-65ea691"
  },
  {
    "abi": null,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-powershell.wasm"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-sharpchen-powershell-powershell",
    "language": "powershell",
    "lastUpdated": "2026-12-30",
    "name": "PowerShell",
    "owners": [
      "sharpchen"
    ],
    "package": "github.com/sharpchen/tree-sitter-powershell",
    "sourceCommit": "9e720e03cf908f9bbf7230ff4fd07d35cad1e8ea",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.3.1.",
    "upstreamSemver": "0.3.1",
    "version": "git-9e720e0"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-wharflab-powershell-powershell",
    "language": "powershell",
    "lastUpdated": "2026-08-05",
    "name": "Powershell",
    "owners": [
      "wharflab"
    ],
    "package": "github.com/wharflab/tree-sitter-powershell",
    "sourceCommit": "21b365bdcf4609a431f4acfd3af9eeca9a348927",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.38.1.",
    "upstreamSemver": "0.38.1",
    "version": "git-21b365b"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-printf.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-printf",
    "language": "printf",
    "lastUpdated": "2026-12-28",
    "name": "Printf",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-printf",
    "sourceCommit": "0337b66c02d8c931ac7cf6b186d0a0f78f99dbd8",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.5.1. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.5.1",
    "version": "git-0337b66"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-prisma",
    "language": "prisma",
    "lastUpdated": "2025-10-02",
    "name": "Prisma",
    "owners": [
      "victorhqc"
    ],
    "package": "github.com/victorhqc/tree-sitter-prisma",
    "sourceCommit": "3556b2c1f20ec9ac91e92d32c43d9d2a0ca3cc49",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 1.6.0.",
    "upstreamSemver": "1.6.0",
    "version": "git-3556b2c"
  },
  {
    "abi": null,
    "artifacts": [],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": false,
      "wasm": false
    },
    "id": "parser-prolog",
    "language": "prolog",
    "lastUpdated": null,
    "name": "Prolog",
    "owners": [
      "foxy"
    ],
    "package": "codeberg.org/foxy/tree-sitter-prolog",
    "sourceCommit": "d8d415f6a1cf80ca138524bcc395810b176d40fa",
    "summary": "Pinned in Helix. No bundled query files detected. Grammar path grammars/prolog.",
    "upstreamSemver": null,
    "version": "git-d8d415f"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-promql",
    "language": "promql",
    "lastUpdated": "2023-08-13",
    "name": "Promql",
    "owners": [
      "MichaHoffmann"
    ],
    "package": "github.com/MichaHoffmann/tree-sitter-promql",
    "sourceCommit": "77625d78eebc3ffc44d114a07b2f348dff3061b0",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-77625d7"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-properties.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-properties",
    "language": "properties",
    "lastUpdated": "2026-12-28",
    "name": "Properties",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-properties",
    "sourceCommit": "55f3787e8fe70348dad2b3a87a1ca0156fa74153",
    "summary": "Real parser repo snapshot. highlights, tags queries. Latest release tag 0.3.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.3.0",
    "version": "git-55f3787"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-coder3101-proto-proto",
    "language": "proto",
    "lastUpdated": "2026-11-17",
    "name": "Proto",
    "owners": [
      "coder3101"
    ],
    "package": "github.com/coder3101/tree-sitter-proto",
    "sourceCommit": "0.6.1",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-0.6.1"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-sdoerner-proto-proto",
    "language": "proto",
    "lastUpdated": "2025-05-09",
    "name": "Proto",
    "owners": [
      "sdoerner"
    ],
    "package": "github.com/sdoerner/tree-sitter-proto",
    "sourceCommit": "35a6a3b543e418b7037328261f40e912c767c598",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-35a6a3b"
  },
  {
    "abi": null,
    "artifacts": [],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": false,
      "wasm": false
    },
    "id": "parser-proverif",
    "language": "proverif",
    "lastUpdated": null,
    "name": "Proverif",
    "owners": [
      "maribu"
    ],
    "package": "codeberg.org/maribu/tree-sitter-proverif",
    "sourceCommit": "7741807092c4009c1fe4c3648da60ca72b1b80f1",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-7741807"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-prql",
    "language": "prql",
    "lastUpdated": "2023-07-28",
    "name": "Prql",
    "owners": [
      "PRQL"
    ],
    "package": "github.com/PRQL/tree-sitter-prql",
    "sourceCommit": "09e158cd3650581c0af4c49c2e5b10c4834c8646",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-09e158c"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "psv/queries/highlights.scm"
      ],
      "injections": [
        "psv/queries/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-psv",
    "language": "psv",
    "lastUpdated": "2026-12-28",
    "name": "Psv",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-csv",
    "sourceCommit": "8a3fa76c436c7774b65318ab3471678637169398",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 1.2.0. Maintained in tree-sitter-grammars. Grammar path psv.",
    "upstreamSemver": "1.2.0",
    "version": "git-8a3fa76"
  },
  {
    "abi": null,
    "artifacts": [],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": false,
      "wasm": false
    },
    "id": "parser-ptx",
    "language": "ptx",
    "lastUpdated": null,
    "name": "Ptx",
    "owners": [
      "jer-gremlin"
    ],
    "package": "codeberg.org/jer-gremlin/tree-sitter-ptx",
    "sourceCommit": "3dfa6758d4c15832d051f933101992b9e01d6611",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-3dfa675"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-pug",
    "language": "pug",
    "lastUpdated": "2024-11-17",
    "name": "Pug",
    "owners": [
      "zealot128"
    ],
    "package": "github.com/zealot128/tree-sitter-pug",
    "sourceCommit": "13e9195370172c86a8b88184cc358b23b677cc46",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-13e9195"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-puppet.wasm"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-puppet",
    "language": "puppet",
    "lastUpdated": "2026-12-28",
    "name": "Puppet",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-puppet",
    "sourceCommit": "cf3b0958b8faae1017ddf41272eace2f679853c1",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 1.3.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "1.3.0",
    "version": "git-cf3b095"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-purescript",
    "language": "purescript",
    "lastUpdated": "2025-06-17",
    "name": "PureScript",
    "owners": [
      "postsolar"
    ],
    "package": "github.com/postsolar/tree-sitter-purescript",
    "sourceCommit": "f541f95ffd6852fbbe88636317c613285bc105af",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.3.0.",
    "upstreamSemver": "0.3.0",
    "version": "git-f541f95"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-pymanifest.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-pymanifest",
    "language": "pymanifest",
    "lastUpdated": "2026-12-28",
    "name": "PyManifest",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-pymanifest",
    "sourceCommit": "928d5a81de4a36f9fa35564cb560319dc0a6e349",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.6.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.6.0",
    "version": "git-928d5a8"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-python.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-konomanoasa-python-python",
    "language": "python",
    "lastUpdated": "2027-01-01",
    "name": "Python",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-python",
    "sourceCommit": "0319e940e68aa6f0b30fba2397a874789a1b9b92",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.10.4.",
    "upstreamSemver": "0.10.4",
    "version": "git-0319e94"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-python.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-tree-sitter-python-python",
    "language": "python",
    "lastUpdated": "2025-09-15",
    "name": "Python",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-python",
    "sourceCommit": "26855eabccb19c6abf499fbc5b8dc7cc9ab8bc64",
    "summary": "Real parser repo snapshot. highlights, tags queries. Latest release tag 0.25.0. Official tree-sitter repository.",
    "upstreamSemver": "0.25.0",
    "version": "git-26855ea"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-python-orchard",
    "language": "python_orchard",
    "lastUpdated": "2026-12-02",
    "name": "PythonOrchard",
    "owners": [
      "grammar-orchard"
    ],
    "package": "github.com/grammar-orchard/tree-sitter-python-orchard",
    "sourceCommit": "6873541d9c4a3a5139fed868e07fab7b7fcf0901",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.6.2.",
    "upstreamSemver": "0.6.2",
    "version": "git-6873541"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-ql.wasm"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-ql",
    "language": "ql",
    "lastUpdated": "2026-10-01",
    "name": "QL",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-ql",
    "sourceCommit": "d9d6c853caf0f882e6371e4d4da5817c48c8a8d8",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.23.1. Official tree-sitter repository.",
    "upstreamSemver": "0.23.1",
    "version": "git-d9d6c85"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-ql_dbscheme.wasm"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-ql-dbscheme",
    "language": "ql-dbscheme",
    "lastUpdated": "2024-11-11",
    "name": "QlDbscheme",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-ql-dbscheme",
    "sourceCommit": "15baf01feb5f20bb3d668d27abc0a36e944b183f",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.23.1. Official tree-sitter repository.",
    "upstreamSemver": "0.23.1",
    "version": "git-15baf01"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-qmldir",
    "language": "qmldir",
    "lastUpdated": "2026-12-28",
    "name": "Qmldir",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-qmldir",
    "sourceCommit": "971f59115a1fdffeb88885eb3d5cced516e6f6d5",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.1.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.1.0",
    "version": "git-971f591"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-qmljs",
    "language": "qmljs",
    "lastUpdated": "2026-07-11",
    "name": "Qmljs",
    "owners": [
      "yuja"
    ],
    "package": "github.com/yuja/tree-sitter-qmljs",
    "sourceCommit": "de96ed62abded51fcdfcbeaaa120e0dd0d20c697",
    "summary": "Real parser repo snapshot. highlights, locals queries. Latest release tag 0.3.1.",
    "upstreamSemver": "0.3.1",
    "version": "git-de96ed6"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-query.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-konomanoasa-query-query",
    "language": "query",
    "lastUpdated": "2027-01-01",
    "name": "Query",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-query",
    "sourceCommit": "e34f5282e75482282e79665dbc69fd3649c08e16",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.11.4.",
    "upstreamSemver": "0.11.4",
    "version": "git-e34f528"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-query.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/query/highlights.scm"
      ],
      "injections": [
        "queries/query/injections.scm"
      ]
    },
    "bundledQueryEditors": [
      "neovim"
    ],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-tree-sitter-grammars-query-query",
    "language": "query",
    "lastUpdated": "2026-12-28",
    "name": "Query",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-query",
    "sourceCommit": "c92c0dc9a685373e0e74cd81efc38dd19dd85199",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 0.8.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.8.0",
    "version": "git-c92c0dc"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-quint",
    "language": "quint",
    "lastUpdated": "2024-10-17",
    "name": "Quint",
    "owners": [
      "gruhn"
    ],
    "package": "github.com/gruhn/tree-sitter-quint",
    "sourceCommit": "eebbd01edfeff6404778c92efe5554e42e506a18",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-eebbd01"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-r.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-r",
    "language": "r",
    "lastUpdated": "2026-06-22",
    "name": "R",
    "owners": [
      "r-lib"
    ],
    "package": "github.com/r-lib/tree-sitter-r",
    "sourceCommit": "58a22794466c0fc15b0d3b40531db751593721e8",
    "summary": "Real parser repo snapshot. highlights, tags queries. Latest release tag 1.3.0.",
    "upstreamSemver": "1.3.0",
    "version": "git-58a2279"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-racket",
    "language": "racket",
    "lastUpdated": "2026-12-16",
    "name": "Racket",
    "owners": [
      "6cdh"
    ],
    "package": "github.com/6cdh/tree-sitter-racket",
    "sourceCommit": "530640107e733f2fcac6ba63c505331d886b45d4",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.25.0.",
    "upstreamSemver": "0.25.0",
    "version": "git-5306401"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/radvd/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-radvd",
    "language": "radvd",
    "lastUpdated": "2026-08-25",
    "name": "Radvd",
    "owners": [
      "mdspan"
    ],
    "package": "github.com/mdspan/tree-sitter-radvd",
    "sourceCommit": "9b7c9cbd531f791b6a2bd537fde1a4df7a3fd769",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-9b7c9cb"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-ralph",
    "language": "ralph",
    "lastUpdated": "2024-06-24",
    "name": "Ralph",
    "owners": [
      "alephium"
    ],
    "package": "github.com/alephium/tree-sitter-ralph",
    "sourceCommit": "f6d81bf7a4599c77388035439cf5801cd461ff77",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-f6d81bf"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-rasi",
    "language": "rasi",
    "lastUpdated": "2025-04-13",
    "name": "Rasi",
    "owners": [
      "Fymyte"
    ],
    "package": "github.com/Fymyte/tree-sitter-rasi",
    "sourceCommit": "e735c6881d8b475aaa4ef8f0a2bdfd825b438143",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-e735c68"
  },
  {
    "id": "parser-razor",
    "name": "Razor",
    "language": "razor",
    "package": "github.com/tris203/tree-sitter-razor",
    "version": "git-397be7c",
    "sourceCommit": "397be7c2f607a7c739f71a9caaa899c1bbc03a82",
    "lastUpdated": "2027-01-01",
    "upstreamSemver": "0.1.1",
    "abi": 15,
    "owners": [
      "tris203"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "artifacts": [
      {
        "kind": "source-archive",
        "format": "tar.gz"
      }
    ],
    "bundledQueryKinds": [
      "highlights"
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.1.1."
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-rbs",
    "language": "rbs",
    "lastUpdated": "2026-10-01",
    "name": "Rbs",
    "owners": [
      "joker1007"
    ],
    "package": "github.com/joker1007/tree-sitter-rbs",
    "sourceCommit": "ff2d91789c0edec421b5c51bad79f59a2abfa81e",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.2.3.",
    "upstreamSemver": "0.2.3",
    "version": "git-ff2d917"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [
      "neovim"
    ],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-re2c",
    "language": "re2c",
    "lastUpdated": "2026-12-28",
    "name": "Re2c",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-re2c",
    "sourceCommit": "5a357788b31523ed8df002e6680d82dd9553b816",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 0.1.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.1.0",
    "version": "git-5a35778"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-readline",
    "language": "readline",
    "lastUpdated": "2026-12-28",
    "name": "Readline",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-readline",
    "sourceCommit": "baea3ae0fd0cc2b48aea59c80208e0c3b72b806c",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 1.1.1. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "1.1.1",
    "version": "git-baea3ae"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-regex.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-regex",
    "language": "regex",
    "lastUpdated": "2025-09-13",
    "name": "Regex",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-regex",
    "sourceCommit": "b2ac15e27fce703d2f37a79ccd94a5c0cbe9720b",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.25.0. Official tree-sitter repository.",
    "upstreamSemver": "0.25.0",
    "version": "git-b2ac15e"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-rego",
    "language": "rego",
    "lastUpdated": "2026-08-18",
    "name": "Rego",
    "owners": [
      "FallenAngel97"
    ],
    "package": "github.com/FallenAngel97/tree-sitter-rego",
    "sourceCommit": "da2a1f63cd877efb05d56de61fe516e90012b9a7",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 1.1.0.",
    "upstreamSemver": "1.1.0",
    "version": "git-da2a1f6"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-requirements.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-requirements",
    "language": "requirements",
    "lastUpdated": "2026-12-28",
    "name": "Requirements",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-requirements",
    "sourceCommit": "2c50b6ee389b718b20571481c368921da85bc7e3",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.6.1. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.6.1",
    "version": "git-2c50b6e"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-rescript",
    "language": "rescript",
    "lastUpdated": "2026-12-24",
    "name": "ReScript",
    "owners": [
      "rescript-lang"
    ],
    "package": "github.com/rescript-lang/tree-sitter-rescript",
    "sourceCommit": "d23cd687d509a5f8adeda8207bae71f704da7c5b",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 6.0.0.",
    "upstreamSemver": "6.0.0",
    "version": "git-d23cd68"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-rifleconf",
    "language": "rifleconf",
    "lastUpdated": "2026-01-23",
    "name": "Rifleconf",
    "owners": [
      "purarue"
    ],
    "package": "github.com/purarue/tree-sitter-rifleconf",
    "sourceCommit": "6389ef0fc0d48f0397ec233109c074a0cb685e36",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-6389ef0"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-ripple",
    "language": "ripple",
    "lastUpdated": "2025-11-15",
    "name": "Ripple",
    "owners": [
      "Ripple-TS"
    ],
    "package": "github.com/Ripple-TS/ripple",
    "sourceCommit": "49762f0a63de0d1845fcd2e6632639c095995336",
    "summary": "Pinned in Helix. No bundled query files detected. Grammar path packages/tree-sitter.",
    "upstreamSemver": null,
    "version": "git-49762f0"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-rnoweb",
    "language": "rnoweb",
    "lastUpdated": "2024-03-14",
    "name": "Rnoweb",
    "owners": [
      "bamonroe"
    ],
    "package": "github.com/bamonroe/tree-sitter-rnoweb",
    "sourceCommit": "1a74dc0ed731ad07db39f063e2c5a6fe528cae7f",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-1a74dc0"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-robot.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-robot",
    "language": "robot",
    "lastUpdated": "2026-10-27",
    "name": "Robot",
    "owners": [
      "Hubro"
    ],
    "package": "github.com/Hubro/tree-sitter-robot",
    "sourceCommit": "85c0bf63b7146292404974e6b01d3f5cb2c80708",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 1.5.0.",
    "upstreamSemver": "1.5.0",
    "version": "git-85c0bf6"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-robots-txt",
    "language": "robots_txt",
    "lastUpdated": "2026-01-02",
    "name": "RobotsTxt",
    "owners": [
      "opa-oz"
    ],
    "package": "github.com/opa-oz/tree-sitter-robots-txt",
    "sourceCommit": "0c066107e3548de79316a6a4ec771e2f7cf7c468",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 1.0.1.",
    "upstreamSemver": "1.0.1",
    "version": "git-0c06610"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "locals",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-roc",
    "language": "roc",
    "lastUpdated": "2026-12-29",
    "name": "Roc",
    "owners": [
      "faldor20"
    ],
    "package": "github.com/faldor20/tree-sitter-roc",
    "sourceCommit": "49c5144fee5689d1794c009e219597a154c15c54",
    "summary": "Real parser repo snapshot. highlights, locals, tags queries. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-49c5144"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-ron",
    "language": "ron",
    "lastUpdated": "2026-12-28",
    "name": "RON",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-ron",
    "sourceCommit": "552e5aa3808fb8b05ea05e8d74bc94b40c1ffaa7",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 0.2.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.2.0",
    "version": "git-552e5aa"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-ros-interface",
    "language": "ros_interface",
    "lastUpdated": "2026-03-19",
    "name": "ROSInterface",
    "owners": [
      "SuperJappie08"
    ],
    "package": "github.com/SuperJappie08/tree-sitter-ros-interface",
    "sourceCommit": "9eed3703424441e1c0fec97cb911cfa199bbeef5",
    "summary": "Real parser repo snapshot. highlights, injections, tags queries. Latest release tag 0.1.1.",
    "upstreamSemver": "0.1.1",
    "version": "git-9eed370"
  },
  {
    "abi": null,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-rpmspec",
    "language": "rpmspec",
    "lastUpdated": null,
    "name": "Rpmspec",
    "owners": [
      "cryptomilk"
    ],
    "package": "gitlab.com/cryptomilk/tree-sitter-rpmspec",
    "sourceCommit": "d0275cd1316d9b7a2e0fae028ce95a5a18741e1d",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-d0275cd"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-rshtml",
    "language": "rshtml",
    "lastUpdated": "2026-03-08",
    "name": "Rshtml",
    "owners": [
      "rshtml"
    ],
    "package": "github.com/rshtml/tree-sitter-rshtml",
    "sourceCommit": "a1499c58d4692ec5bc0faed790b4e90ab0fb8996",
    "summary": "Pinned in Helix. highlights, injections queries.",
    "upstreamSemver": null,
    "version": "git-a1499c5"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-rst",
    "language": "rst",
    "lastUpdated": "2026-06-09",
    "name": "Rst",
    "owners": [
      "stsewd"
    ],
    "package": "github.com/stsewd/tree-sitter-rst",
    "sourceCommit": "a60f1070b824cb8bb8409b4b6d7da0d07997c30e",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-a60f107"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-ruby.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-ruby",
    "language": "ruby",
    "lastUpdated": "2026-03-10",
    "name": "Ruby",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-ruby",
    "sourceCommit": "ad907a69da0c8a4f7a943a7fe012712208da6dee",
    "summary": "Real parser repo snapshot. highlights, tags queries. Latest release tag 0.23.1. Official tree-sitter repository.",
    "upstreamSemver": "0.23.1",
    "version": "git-ad907a6"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-runescript",
    "language": "runescript",
    "lastUpdated": "2024-11-06",
    "name": "RuneScript",
    "owners": [
      "LostCityRS"
    ],
    "package": "github.com/LostCityRS/tree-sitter-runescript",
    "sourceCommit": "cf85bbd5da0c5ad243301d889c7f84d790a4cae4",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-cf85bbd"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-rust.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-konomanoasa-rust-rust",
    "language": "rust",
    "lastUpdated": "2027-01-01",
    "name": "Rust",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-rust",
    "sourceCommit": "1142fdd230a3db09d5f99dfe58450b76d8efaa7b",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.10.4.",
    "upstreamSemver": "0.10.4",
    "version": "git-1142fdd"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-rust.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-tree-sitter-rust-rust",
    "language": "rust",
    "lastUpdated": "2026-03-27",
    "name": "Rust",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-rust",
    "sourceCommit": "77a3747266f4d621d0757825e6b11edcbf991ca5",
    "summary": "Real parser repo snapshot. highlights, injections, tags queries. Latest release tag 0.24.2. Official tree-sitter repository.",
    "upstreamSemver": "0.24.2",
    "version": "git-77a3747"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-rust-format-args",
    "language": "rust-format-args",
    "lastUpdated": "2025-06-06",
    "name": "Rust Format Args",
    "owners": [
      "nik-rev"
    ],
    "package": "github.com/nik-rev/tree-sitter-rust-format-args",
    "sourceCommit": "84ffe550e261cf5ea40a0ec31849ba2443bae99f",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-84ffe55"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-rust-orchard",
    "language": "rust_orchard",
    "lastUpdated": "2026-10-29",
    "name": "RustOrchard",
    "owners": [
      "grammar-orchard"
    ],
    "package": "github.com/grammar-orchard/tree-sitter-rust-orchard",
    "sourceCommit": "7d8120b8fd67c88f7fe0a3d45acf70f3d8080a53",
    "summary": "Real parser repo snapshot. highlights, injections, tags queries. Latest release tag 0.16.11.",
    "upstreamSemver": "0.16.11",
    "version": "git-7d8120b"
  },
  {
    "id": "parser-sas",
    "name": "TreeSitterSas",
    "language": "sas",
    "package": "github.com/ix-infrastructure/tree-sitter-sas",
    "version": "git-5b86f96",
    "sourceCommit": "5b86f9630df040bb3e4890f94d54dda58abd9e33",
    "lastUpdated": "2027-01-01",
    "upstreamSemver": "0.4.2",
    "abi": 14,
    "owners": [
      "ix-infrastructure"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "artifacts": [
      {
        "kind": "source-archive",
        "format": "tar.gz"
      },
      {
        "kind": "release-asset",
        "format": "wasm",
        "name": "tree-sitter-sas.wasm"
      }
    ],
    "bundledQueryKinds": [],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.4.2."
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-scala.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "locals",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-scala",
    "language": "scala",
    "lastUpdated": "2026-12-15",
    "name": "Scala",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-scala",
    "sourceCommit": "f1a92e8da826ef8125bc20bd89cecd284d467195",
    "summary": "Real parser repo snapshot. highlights, locals, tags queries. Latest release tag 0.26.15. Official tree-sitter repository.",
    "upstreamSemver": "0.26.15",
    "version": "git-f1a92e8"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-scfg",
    "language": "scfg",
    "lastUpdated": "2025-10-29",
    "name": "Scfg",
    "owners": [
      "rockorager"
    ],
    "package": "github.com/rockorager/tree-sitter-scfg",
    "sourceCommit": "d850fd470445d73de318a21d734d1e09e29b773c",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.0.1.",
    "upstreamSemver": "0.0.1",
    "version": "git-d850fd4"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-scheme",
    "language": "scheme",
    "lastUpdated": "2026-10-12",
    "name": "Scheme",
    "owners": [
      "6cdh"
    ],
    "package": "github.com/6cdh/tree-sitter-scheme",
    "sourceCommit": "45c72463ac4260ef6e07d1c0642ed43d4e9957b4",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.25.0.",
    "upstreamSemver": "0.25.0",
    "version": "git-45c7246"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-serenadeai-scss-scss",
    "language": "scss",
    "lastUpdated": "2022-02-03",
    "name": "Scss",
    "owners": [
      "serenadeai"
    ],
    "package": "github.com/serenadeai/tree-sitter-scss",
    "sourceCommit": "c478c6868648eff49eb04a4df90d703dc45b312a",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-c478c68"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-simeonoff-scss-scss",
    "language": "scss",
    "lastUpdated": "2026-03-25",
    "name": "Scss",
    "owners": [
      "simeonoff"
    ],
    "package": "github.com/simeonoff/tree-sitter-scss",
    "sourceCommit": "db0072fc9af1a2b488b646b4e6360e96541f495d",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-db0072f"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-tree-sitter-grammars-scss-scss",
    "language": "scss",
    "lastUpdated": "2026-10-05",
    "name": "SCSS",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-scss",
    "sourceCommit": "5da5ba71a558b007b352c505bfcd9095ae337022",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 1.0.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "1.0.0",
    "version": "git-5da5ba7"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-sdml",
    "language": "sdml",
    "lastUpdated": "2026-12-12",
    "name": "Sdml",
    "owners": [
      "sdm-lang"
    ],
    "package": "github.com/sdm-lang/tree-sitter-sdml",
    "sourceCommit": "c8d8caab05781a423e46da6afeda586fac47e660",
    "summary": "Real parser repo snapshot. highlights, injections, locals, tags queries. Latest release tag 0.4.14.",
    "upstreamSemver": "0.4.14",
    "version": "git-c8d8caa"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-sed-ere.wasm"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-sed.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-sed",
    "language": "sed",
    "lastUpdated": "2027-01-01",
    "name": "Sed",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-sed",
    "sourceCommit": "c4dd9090a87ecb1e8cf6982fab33a7cf59120991",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.32.3.",
    "upstreamSemver": "0.32.3",
    "version": "git-c4dd909"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-sed-ere.wasm"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-sed.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "sed_ere/queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-sed-ere",
    "language": "sed_ere",
    "lastUpdated": "2027-01-01",
    "name": "Sed Ere",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-sed",
    "sourceCommit": "c4dd9090a87ecb1e8cf6982fab33a7cf59120991",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.32.3. Grammar path sed_ere.",
    "upstreamSemver": "0.32.3",
    "version": "git-c4dd909"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "sflog/queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-sflog",
    "language": "sflog",
    "lastUpdated": "2026-11-27",
    "name": "sfLog",
    "owners": [
      "aheber"
    ],
    "package": "github.com/aheber/tree-sitter-sfapex",
    "sourceCommit": "06b8d2dc9258066df4139592c876bf5c37ce9fe5",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 3.0.2. Grammar path sflog.",
    "upstreamSemver": "3.0.2",
    "version": "git-06b8d2d"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-sgf",
    "language": "sgf",
    "lastUpdated": "2026-05-27",
    "name": "Sgf",
    "owners": [
      "lykahb"
    ],
    "package": "github.com/lykahb/tree-sitter-sgf",
    "sourceCommit": "b7e0fb713b29495722e056fdc3dc4f889f6d6ed2",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-b7e0fb7"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-sh.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-sh",
    "language": "sh",
    "lastUpdated": "2027-01-01",
    "name": "Sh",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-sh",
    "sourceCommit": "e9f869999401fc509c2f9cb55f9f6918489f4fce",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.34.3.",
    "upstreamSemver": "0.34.3",
    "version": "git-e9f8699"
  },
  {
    "abi": null,
    "artifacts": [],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": false,
      "wasm": false
    },
    "id": "parser-shellcheckrc",
    "language": "shellcheckrc",
    "lastUpdated": null,
    "name": "Shellcheckrc",
    "owners": [
      "kpbaks"
    ],
    "package": "codeberg.org/kpbaks/tree-sitter-shellcheckrc",
    "sourceCommit": "ad3da4e8f7fd72dcc5e93a6b89822c59a7cd10ff",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-ad3da4e"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-slang",
    "language": "slang",
    "lastUpdated": "2026-12-28",
    "name": "Slang",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-slang",
    "sourceCommit": "84ebbd1effededea93ecda076d261a11608090ad",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.3.1. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.3.1",
    "version": "git-84ebbd1"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-slim",
    "language": "slim",
    "lastUpdated": "2026-04-15",
    "name": "Slim",
    "owners": [
      "theoo"
    ],
    "package": "github.com/theoo/tree-sitter-slim",
    "sourceCommit": "d4ff7e388eb271c04662f2176c08548c9c51078f",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-d4ff7e3"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-slint",
    "language": "slint",
    "lastUpdated": "2026-12-14",
    "name": "Slint",
    "owners": [
      "slint-ui"
    ],
    "package": "github.com/slint-ui/tree-sitter-slint",
    "sourceCommit": "0571ad2fddb0079bb5d0dc849a49ca872e21c954",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.0.1.",
    "upstreamSemver": "0.0.1",
    "version": "git-0571ad2"
  },
  {
    "abi": null,
    "artifacts": [],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": false,
      "wasm": false
    },
    "id": "parser-slisp",
    "language": "slisp",
    "lastUpdated": null,
    "name": "Slisp",
    "owners": [
      "~xguerin"
    ],
    "package": "git.sr.ht/~xguerin/tree-sitter-slisp",
    "sourceCommit": "e14f62169145d9661c1ab16790f527770d157bb8",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-e14f621"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [
      "neovim"
    ],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-smali",
    "language": "smali",
    "lastUpdated": "2026-12-28",
    "name": "Smali",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-smali",
    "sourceCommit": "3ed14a35f01cb210387b21c041822dda275af0c4",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 1.0.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "1.0.0",
    "version": "git-3ed14a3"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-smithy",
    "language": "smithy",
    "lastUpdated": "2025-05-13",
    "name": "Smithy",
    "owners": [
      "indoorvivants"
    ],
    "package": "github.com/indoorvivants/tree-sitter-smithy",
    "sourceCommit": "ec4fe14586f2b0a1bc65d6db17f8d8acd8a90433",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-ec4fe14"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-giorbo-sml-sml",
    "language": "sml",
    "lastUpdated": "2022-09-04",
    "name": "Sml",
    "owners": [
      "Giorbo"
    ],
    "package": "github.com/Giorbo/tree-sitter-sml",
    "sourceCommit": "bd4055d5554614520d4a0706b34dc0c317c6b608",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-bd4055d"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-matthewfluet-sml-sml",
    "language": "sml",
    "lastUpdated": "2025-05-22",
    "name": "SML",
    "owners": [
      "MatthewFluet"
    ],
    "package": "github.com/MatthewFluet/tree-sitter-sml",
    "sourceCommit": "fd4b4955bb998262840ab8119885b3edf20ea75a",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.23.0.",
    "upstreamSemver": "0.23.0",
    "version": "git-fd4b495"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/snakemake/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-snakemake",
    "language": "snakemake",
    "lastUpdated": "2025-09-18",
    "name": "Snakemake",
    "owners": [
      "osthomas"
    ],
    "package": "github.com/osthomas/tree-sitter-snakemake",
    "sourceCommit": "68010430c3e51c0e84c1ce21c6551df0e2469f51",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 2.1.0.",
    "upstreamSemver": "2.1.0",
    "version": "git-6801043"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-snl",
    "language": "snl",
    "lastUpdated": "2025-09-17",
    "name": "Snl",
    "owners": [
      "minijackson"
    ],
    "package": "github.com/minijackson/tree-sitter-snl",
    "sourceCommit": "846e2d6809ac5863a15b5494f20fd267c21221c8",
    "summary": "Pinned in nvim-treesitter. highlights, injections queries.",
    "upstreamSemver": null,
    "version": "git-846e2d6"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-solidity",
    "language": "solidity",
    "lastUpdated": "2026-02-11",
    "name": "Solidity",
    "owners": [
      "JoranHonig"
    ],
    "package": "github.com/JoranHonig/tree-sitter-solidity",
    "sourceCommit": "048fe686cb1fde267243739b8bdbec8fc3a55272",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 1.2.3.",
    "upstreamSemver": "1.2.3",
    "version": "git-048fe68"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "soql/queries/highlights-distinct.scm",
        "soql/queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-soql",
    "language": "soql",
    "lastUpdated": "2026-11-27",
    "name": "soql",
    "owners": [
      "aheber"
    ],
    "package": "github.com/aheber/tree-sitter-sfapex",
    "sourceCommit": "06b8d2dc9258066df4139592c876bf5c37ce9fe5",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 3.0.2. Grammar path soql.",
    "upstreamSemver": "3.0.2",
    "version": "git-06b8d2d"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "soql/queries/highlights.scm",
        "sosl/queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-sosl",
    "language": "sosl",
    "lastUpdated": "2026-11-27",
    "name": "sosl",
    "owners": [
      "aheber"
    ],
    "package": "github.com/aheber/tree-sitter-sfapex",
    "sourceCommit": "06b8d2dc9258066df4139592c876bf5c37ce9fe5",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 3.0.2. Grammar path sosl.",
    "upstreamSemver": "3.0.2",
    "version": "git-06b8d2d"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-sourcepawn.wasm"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-sourcepawn",
    "language": "sourcepawn",
    "lastUpdated": "2026-08-27",
    "name": "Sourcepawn",
    "owners": [
      "nilshelmig"
    ],
    "package": "github.com/nilshelmig/tree-sitter-sourcepawn",
    "sourceCommit": "2ef2d389c29b952f8b23909783f7d3c7972046f5",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.8.0.",
    "upstreamSemver": "0.8.0",
    "version": "git-2ef2d38"
  },
  {
    "abi": null,
    "artifacts": [],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": false,
      "wasm": false
    },
    "id": "parser-spade",
    "language": "spade",
    "lastUpdated": null,
    "name": "Spade",
    "owners": [
      "spade-lang"
    ],
    "package": "codeberg.org/spade-lang/tree-sitter-spade",
    "sourceCommit": "4eb2fc0173e48564421721f8e4f25a0fde89ac70",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-4eb2fc0"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-sparql",
    "language": "sparql",
    "lastUpdated": "2025-10-15",
    "name": "SPARQL",
    "owners": [
      "GordianDziwis"
    ],
    "package": "github.com/GordianDziwis/tree-sitter-sparql",
    "sourceCommit": "1ef52d35a73a2a5f2e433ecfd1c751c1360a923b",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-1ef52d3"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-spicedb",
    "language": "spicedb",
    "lastUpdated": "2024-02-08",
    "name": "Spicedb",
    "owners": [
      "authzed"
    ],
    "package": "github.com/authzed/tree-sitter-spicedb",
    "sourceCommit": "a4e4645651f86d6684c15dfa9931b7841dc52a66",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-a4e4645"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-sproto",
    "language": "sproto",
    "lastUpdated": "2025-08-12",
    "name": "Sproto",
    "owners": [
      "hanxi"
    ],
    "package": "github.com/hanxi/tree-sitter-sproto",
    "sourceCommit": "d554c1456e35e7b2690552d52921c987d0cf6799",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-d554c14"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "so",
        "kind": "release-asset",
        "name": "sqf-x86_64-pc-linux-gnu.so"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-sqf.wasm"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-sqf",
    "language": "sqf",
    "lastUpdated": "2026-07-17",
    "name": "Sqf",
    "owners": [
      "Tuupertunut"
    ],
    "package": "github.com/Tuupertunut/tree-sitter-sqf",
    "sourceCommit": "0f66ff5b9f47283fa9d51f639a7c8d926c3e18c6",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 3.0.0.",
    "upstreamSemver": "3.0.0",
    "version": "git-0f66ff5"
  },
  {
    "abi": null,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-sql",
    "language": "sql",
    "lastUpdated": "2027-01-01",
    "name": "SQL",
    "owners": [
      "DerekStride"
    ],
    "package": "github.com/DerekStride/tree-sitter-sql",
    "sourceCommit": "fc7cb66c8e656c79275927596f3f116c8d537521",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.3.13.",
    "upstreamSemver": "0.3.13",
    "version": "git-fc7cb66"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [
      "neovim"
    ],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-squirrel",
    "language": "squirrel",
    "lastUpdated": "2026-12-28",
    "name": "Squirrel",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-squirrel",
    "sourceCommit": "694541d9c55ccd4356094ed341fb1ad7cc0f474c",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 1.0.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "1.0.0",
    "version": "git-694541d"
  },
  {
    "id": "parser-ssh-client-config",
    "name": "SshClientConfig",
    "language": "ssh-client-config",
    "package": "github.com/metio/tree-sitter-ssh-client-config",
    "version": "git-6a501f3",
    "sourceCommit": "6a501f3d904d8aff0baaa1c326e6e65458f57425",
    "lastUpdated": "2027-01-02",
    "upstreamSemver": "2026.12.31",
    "abi": 14,
    "owners": [
      "metio"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "artifacts": [
      {
        "kind": "source-archive",
        "format": "tar.gz"
      }
    ],
    "bundledQueryKinds": [
      "highlights"
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 2026.12.31."
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-ssh_config.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-ssh-config",
    "language": "ssh_config",
    "lastUpdated": "2026-12-28",
    "name": "SSHConfig",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-ssh-config",
    "sourceCommit": "789b937047dcf03695f15a9aa50eaab8b3e50684",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 0.5.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.5.0",
    "version": "git-789b937"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "grammars/stan/queries/highlights.scm"
      ],
      "locals": [
        "grammars/stan/queries/locals.scm"
      ],
      "tags": [
        "grammars/stan/queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "locals",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-stan",
    "language": "stan",
    "lastUpdated": "2026-08-03",
    "name": "Stan",
    "owners": [
      "WardBrian"
    ],
    "package": "github.com/WardBrian/tree-sitter-stan",
    "sourceCommit": "5cb0af258b56a422da16eb372b1bbe422f136e52",
    "summary": "Real parser repo snapshot. highlights, locals, tags queries. Latest release tag 0.3.1. Grammar path grammars/stan/.",
    "upstreamSemver": "0.3.1",
    "version": "git-5cb0af2"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "grammars/stanfunctions/queries/sf-highlights.scm"
      ],
      "locals": [
        "grammars/stanfunctions/queries/sf-locals.scm"
      ],
      "tags": [
        "grammars/stanfunctions/queries/sf-tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "locals",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-stanfunctions",
    "language": "stanfunctions",
    "lastUpdated": "2026-08-03",
    "name": "StanFunctions",
    "owners": [
      "WardBrian"
    ],
    "package": "github.com/WardBrian/tree-sitter-stan",
    "sourceCommit": "5cb0af258b56a422da16eb372b1bbe422f136e52",
    "summary": "Real parser repo snapshot. highlights, locals, tags queries. Latest release tag 0.3.1. Grammar path grammars/stanfunctions/.",
    "upstreamSemver": "0.3.1",
    "version": "git-5cb0af2"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-starlark.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-starlark",
    "language": "starlark",
    "lastUpdated": "2026-12-28",
    "name": "Starlark",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-starlark",
    "sourceCommit": "33d5e6747c8fa209e2a25e4e4b23fcc560759b8c",
    "summary": "Real parser repo snapshot. highlights, injections, locals, tags queries. Latest release tag 1.3.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "1.3.0",
    "version": "git-33d5e67"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-strace",
    "language": "strace",
    "lastUpdated": "2025-12-21",
    "name": "strace",
    "owners": [
      "sigmaSd"
    ],
    "package": "github.com/sigmaSd/tree-sitter-strace",
    "sourceCommit": "ac874ddfcc08d689fee1f4533789e06d88388f29",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-ac874dd"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-strictdoc",
    "language": "strictdoc",
    "lastUpdated": "2025-09-22",
    "name": "Strictdoc",
    "owners": [
      "manueldiagostino"
    ],
    "package": "github.com/manueldiagostino/tree-sitter-strictdoc",
    "sourceCommit": "bba07bd4d41835e3e5f456a9603ce601b1be1937",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-bba07bd"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-styled",
    "language": "styled",
    "lastUpdated": "2025-02-25",
    "name": "Styled",
    "owners": [
      "mskelton"
    ],
    "package": "github.com/mskelton/tree-sitter-styled",
    "sourceCommit": "319cdcaa0346ba6db668a222d938e5c3569e2a51",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-319cdca"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-styx",
    "language": "styx",
    "lastUpdated": "2026-05-22",
    "name": "Styx",
    "owners": [
      "bearcove"
    ],
    "package": "github.com/bearcove/styx",
    "sourceCommit": "51feb2a67f211e806e5e2764bc5c06738a6c40d7",
    "summary": "Pinned in Helix. No bundled query files detected. Grammar path crates/tree-sitter-styx.",
    "upstreamSemver": null,
    "version": "git-51feb2a"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-supercollider",
    "language": "supercollider",
    "lastUpdated": "2026-03-22",
    "name": "SuperCollider",
    "owners": [
      "madskjeldgaard"
    ],
    "package": "github.com/madskjeldgaard/tree-sitter-supercollider",
    "sourceCommit": "2b03ff49dd19b046add072d0861c4d1ca8a384c8",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.3.0.",
    "upstreamSemver": "0.3.0",
    "version": "git-2b03ff4"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-superhtml",
    "language": "superhtml",
    "lastUpdated": "2026-10-30",
    "name": "Superhtml",
    "owners": [
      "kristoff-it"
    ],
    "package": "github.com/kristoff-it/superhtml",
    "sourceCommit": "v0.7.1",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected. Grammar path tree-sitter-superhtml.",
    "upstreamSemver": null,
    "version": "git-v0.7.1"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-surface",
    "language": "surface",
    "lastUpdated": "2022-01-19",
    "name": "Surface",
    "owners": [
      "connorlay"
    ],
    "package": "github.com/connorlay/tree-sitter-surface",
    "sourceCommit": "f4586b35ac8548667a9aaa4eae44456c1f43d032",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-f4586b3"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-themixednuts-htmlx-svelte",
    "language": "svelte",
    "lastUpdated": "2026-06-02",
    "name": "Svelte",
    "owners": [
      "themixednuts"
    ],
    "package": "github.com/themixednuts/tree-sitter-htmlx",
    "sourceCommit": "c9b9cc35709fff494a3a9e41cd9471b633649e45",
    "summary": "Pinned in Helix. No bundled query files detected. Grammar path crates/tree-sitter-svelte.",
    "upstreamSemver": null,
    "version": "git-c9b9cc3"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-tree-sitter-grammars-svelte-svelte",
    "language": "svelte",
    "lastUpdated": "2026-12-31",
    "name": "Svelte",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-svelte",
    "sourceCommit": "0dd632e59615fdd912c80aab8c98d0f11361a68f",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 1.0.2. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "1.0.2",
    "version": "git-0dd632e"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-sway",
    "language": "sway",
    "lastUpdated": "2025-09-02",
    "name": "Sway",
    "owners": [
      "FuelLabs"
    ],
    "package": "github.com/FuelLabs/tree-sitter-sway",
    "sourceCommit": "9b7845ce06ecb38b040c3940970b4fd0adc331d1",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 1.0.0.",
    "upstreamSemver": "1.0.0",
    "version": "git-9b7845c"
  },
  {
    "abi": null,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-swift.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-alex-pinkus-swift-swift",
    "language": "swift",
    "lastUpdated": "2027-01-01",
    "name": "Swift",
    "owners": [
      "alex-pinkus"
    ],
    "package": "github.com/alex-pinkus/tree-sitter-swift",
    "sourceCommit": "3f7b242a167e9cbcd9fb26e5b6e01a2caaad9e8b",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 0.7.8.",
    "upstreamSemver": "0.7.8",
    "version": "git-3f7b242"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-swift.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-konomanoasa-swift-swift",
    "language": "swift",
    "lastUpdated": "2027-01-01",
    "name": "Swift",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-swift",
    "sourceCommit": "e48186ea4674a69c4239e5a91e7b8187f4de8049",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.6.3.",
    "upstreamSemver": "0.6.3",
    "version": "git-e48186e"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-sxhkdrc",
    "language": "sxhkdrc",
    "lastUpdated": "2022-08-31",
    "name": "Sxhkdrc",
    "owners": [
      "RaafatTurki"
    ],
    "package": "github.com/RaafatTurki/tree-sitter-sxhkdrc",
    "sourceCommit": "440d5f913d9465c9c776a1bd92334d32febcf065",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-440d5f9"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-systemtap",
    "language": "systemtap",
    "lastUpdated": "2024-08-07",
    "name": "Systemtap",
    "owners": [
      "ok-ryoko"
    ],
    "package": "github.com/ok-ryoko/tree-sitter-systemtap",
    "sourceCommit": "f2b378a9af0b7e1192cff67a5fb45508c927205d",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-f2b378a"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-systemverilog.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-systemverilog",
    "language": "systemverilog",
    "lastUpdated": "2026-12-21",
    "name": "SystemVerilog",
    "owners": [
      "gmlarumbe"
    ],
    "package": "github.com/gmlarumbe/tree-sitter-systemverilog",
    "sourceCommit": "b9b112a3035ad764ffae07b9b66fefd63e08fb3f",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.5.0.",
    "upstreamSemver": "0.5.0",
    "version": "git-b9b112a"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-xasc-t32-t32",
    "language": "t32",
    "lastUpdated": "2026-11-14",
    "name": "T32",
    "owners": [
      "xasc"
    ],
    "package": "github.com/xasc/tree-sitter-t32",
    "sourceCommit": "v10.0.0",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-v10.0.0"
  },
  {
    "abi": null,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-xasc-t32-t32-2",
    "language": "t32",
    "lastUpdated": null,
    "name": "T32",
    "owners": [
      "xasc"
    ],
    "package": "gitlab.com/xasc/tree-sitter-t32",
    "sourceCommit": "6da5e3cbabd376b566d04282005e52ffe67ef74a",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-6da5e3c"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-flakebi-tablegen-tablegen",
    "language": "tablegen",
    "lastUpdated": "2024-10-04",
    "name": "Tablegen",
    "owners": [
      "Flakebi"
    ],
    "package": "github.com/Flakebi/tree-sitter-tablegen",
    "sourceCommit": "3e9c4822ab5cdcccf4f8aa9dcd42117f736d51d9",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-3e9c482"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [
      "neovim"
    ],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-tree-sitter-grammars-tablegen-tablegen",
    "language": "tablegen",
    "lastUpdated": "2026-12-28",
    "name": "TableGen",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-tablegen",
    "sourceCommit": "e8c5d3179dbbe63b6d00e1d32b7e4b2ac90284b6",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 0.0.1. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.0.1",
    "version": "git-e8c5d31"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-tact",
    "language": "tact",
    "lastUpdated": "2026-07-08",
    "name": "Tact",
    "owners": [
      "tact-lang"
    ],
    "package": "github.com/tact-lang/tree-sitter-tact",
    "sourceCommit": "1c689f0a8bbe5910db628a62bfc26d37f54bf9be",
    "summary": "Real parser repo snapshot. highlights, injections, locals, tags queries. Latest release tag 1.6.0.",
    "upstreamSemver": "1.6.0",
    "version": "git-1c689f0"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-task",
    "language": "task",
    "lastUpdated": "2022-08-17",
    "name": "Task",
    "owners": [
      "AlexanderBrevig"
    ],
    "package": "github.com/AlexanderBrevig/tree-sitter-task",
    "sourceCommit": "f2cb435c5dbf3ee19493e224485d977cb2d36d8b",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-f2cb435"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/tcl/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-tcl",
    "language": "tcl",
    "lastUpdated": "2026-12-30",
    "name": "Tcl",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-tcl",
    "sourceCommit": "f63a8c2dcc79ace3bfaf5cf72a4d0f87773606e4",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 1.1.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "1.1.0",
    "version": "git-f63a8c2"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-teal.wasm"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-teal",
    "language": "teal",
    "lastUpdated": "2026-08-13",
    "name": "Teal",
    "owners": [
      "euclidianAce"
    ],
    "package": "github.com/euclidianAce/tree-sitter-teal",
    "sourceCommit": "ac6b42ffb23d5d52b582c02508dd3524ac0ba3df",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-ac6b42f"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/templ/highlights.scm"
      ],
      "injections": [
        "queries/templ/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-templ",
    "language": "templ",
    "lastUpdated": "2026-12-20",
    "name": "Templ",
    "owners": [
      "vrischmann"
    ],
    "package": "github.com/vrischmann/tree-sitter-templ",
    "sourceCommit": "14b3c846ca3a48df7c6f56be9b72bba3f855e86f",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 2.2.0.",
    "upstreamSemver": "2.2.0",
    "version": "git-14b3c84"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-tera",
    "language": "tera",
    "lastUpdated": "2026-12-19",
    "name": "Tera",
    "owners": [
      "uncenter"
    ],
    "package": "github.com/uncenter/tree-sitter-tera",
    "sourceCommit": "72c5edefc3cb0a1be52a5722dc1daf5e1dab0629",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 0.1.3.",
    "upstreamSemver": "0.1.3",
    "version": "git-72c5ede"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-hcl.wasm"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-terraform.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "dialects/terraform/queries/hcl/highlights.scm",
        "dialects/terraform/queries/terraform/highlights.scm"
      ],
      "injections": [
        "dialects/terraform/queries/hcl/injections.scm",
        "dialects/terraform/queries/terraform/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-terraform",
    "language": "terraform",
    "lastUpdated": "2026-12-30",
    "name": "Terraform",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-hcl",
    "sourceCommit": "ab500d33245a48ddd76a95e75877c26711d31120",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 2.0.0. Maintained in tree-sitter-grammars. Grammar path dialects/terraform.",
    "upstreamSemver": "2.0.0",
    "version": "git-ab500d3"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-test.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/test/highlights.scm"
      ],
      "injections": [
        "queries/test/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-test",
    "language": "test",
    "lastUpdated": "2026-12-30",
    "name": "Test",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-test",
    "sourceCommit": "81ebbc669edb0f95c53fa924c7d6d75ff0b985fe",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 0.4.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.4.0",
    "version": "git-81ebbc6"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-textproto",
    "language": "textproto",
    "lastUpdated": "2024-10-16",
    "name": "Textproto",
    "owners": [
      "PorterAtGoogle"
    ],
    "package": "github.com/PorterAtGoogle/tree-sitter-textproto",
    "sourceCommit": "568471b80fd8793d37ed01865d8c2208a9fefd1b",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-568471b"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [
      "neovim"
    ],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-thrift",
    "language": "thrift",
    "lastUpdated": "2026-12-28",
    "name": "Thrift",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-thrift",
    "sourceCommit": "b7b91859ecdb8e356f453f712ec04220691cec29",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 0.5.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.5.0",
    "version": "git-b7b9185"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-tiger",
    "language": "tiger",
    "lastUpdated": "2025-03-13",
    "name": "Tiger",
    "owners": [
      "ambroisie"
    ],
    "package": "github.com/ambroisie/tree-sitter-tiger",
    "sourceCommit": "4a77b2d7a004587646bddc4e854779044b6db459",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-4a77b2d"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-tlaplus.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-tlaplus",
    "language": "tlaplus",
    "lastUpdated": "2026-02-17",
    "name": "TLAplus",
    "owners": [
      "tlaplus-community"
    ],
    "package": "github.com/tlaplus-community/tree-sitter-tlaplus",
    "sourceCommit": "add40814fda369f6efd989977b2c498aaddde984",
    "summary": "Real parser repo snapshot. highlights, locals queries. Latest release tag 1.5.0.",
    "upstreamSemver": "1.5.0",
    "version": "git-add4081"
  },
  {
    "abi": null,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-tmux",
    "language": "tmux",
    "lastUpdated": "2026-10-30",
    "name": "tmux",
    "owners": [
      "Freed-Wu"
    ],
    "package": "github.com/Freed-Wu/tree-sitter-tmux",
    "sourceCommit": "d974a14c2ca7b6303588c813e120864db0f7ab02",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.1.4.",
    "upstreamSemver": "0.1.4",
    "version": "git-d974a14"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-todotxt",
    "language": "todotxt",
    "lastUpdated": "2024-01-15",
    "name": "Todotxt",
    "owners": [
      "arnarg"
    ],
    "package": "github.com/arnarg/tree-sitter-todotxt",
    "sourceCommit": "3937c5cd105ec4127448651a21aef45f52d19609",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-3937c5c"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-tolk",
    "language": "tolk",
    "lastUpdated": "2025-07-14",
    "name": "Tolk",
    "owners": [
      "ton-blockchain"
    ],
    "package": "github.com/ton-blockchain/ton-language-server",
    "sourceCommit": "e90dbb89f8ec8fbf8a16b61a31d6cc19a840de4f",
    "summary": "Pinned in Helix. No bundled query files detected. Grammar path server/src/languages/tolk/tree-sitter-tolk.",
    "upstreamSemver": null,
    "version": "git-e90dbb8"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-toml.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-konomanoasa-toml-toml",
    "language": "toml",
    "lastUpdated": "2027-01-01",
    "name": "Toml",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-toml",
    "sourceCommit": "9c801d725f7e2ff966cac3023ffac96c38c66f91",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.15.2.",
    "upstreamSemver": "0.15.2",
    "version": "git-9c801d7"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-toml.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-tree-sitter-grammars-toml-toml",
    "language": "toml",
    "lastUpdated": "2026-12-28",
    "name": "TOML",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-toml",
    "sourceCommit": "3aed5691e5643ab85f524a36a3f9c825d3c89a4f",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.7.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.7.0",
    "version": "git-3aed569"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "indents": [
        "queries/indents.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "indents",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-topaz",
    "language": "topaz",
    "lastUpdated": "2026-12-18",
    "name": "Topaz",
    "owners": [
      "studiohaze"
    ],
    "package": "github.com/studiohaze/tree-sitter-topaz",
    "sourceCommit": "669060c837835bb4439fd713e62141adc156cffd",
    "summary": "Real parser repo snapshot. highlights, indents, injections, locals queries. Latest release tag 5.21.0.",
    "upstreamSemver": "5.21.0",
    "version": "git-669060c"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-tql",
    "language": "tql",
    "lastUpdated": "2026-05-13",
    "name": "Tql",
    "owners": [
      "tenzir"
    ],
    "package": "github.com/tenzir/tree-sitter-tql",
    "sourceCommit": "477e8ba230867b9135deb7af88ea96f160900173",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-477e8ba"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-tree-sitter-vb-dotnet",
    "language": "tree_sitter_vb_dotnet",
    "lastUpdated": "2025-07-28",
    "name": "TreeSitterVbDotnet",
    "owners": [
      "CodeAnt-AI"
    ],
    "package": "github.com/CodeAnt-AI/tree-sitter-vb-dotnet",
    "sourceCommit": "cfca210ce8fdcb5245bd9cd5c47ce0a21a8488d5",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-cfca210"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-treesitter-gularen",
    "language": "treesitter-gularen",
    "lastUpdated": "2025-11-07",
    "name": "TreesitterGularen",
    "owners": [
      "noorwachid"
    ],
    "package": "github.com/noorwachid/tree-sitter-gularen",
    "sourceCommit": "9b089d770db747cf9239b237e1fc356a06591139",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 1.0.0.",
    "upstreamSemver": "1.0.0",
    "version": "git-9b089d7"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-tssexp",
    "language": "tssexp",
    "lastUpdated": "2026-12-30",
    "name": "Tssexp",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-tssexp",
    "sourceCommit": "57b6d2d015cec88af8a288fc78d0b6c6dbee8426",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.1.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.1.0",
    "version": "git-57b6d2d"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "tsv/queries/highlights.scm"
      ],
      "injections": [
        "tsv/queries/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-tsv",
    "language": "tsv",
    "lastUpdated": "2026-12-28",
    "name": "Tsv",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-csv",
    "sourceCommit": "8a3fa76c436c7774b65318ab3471678637169398",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 1.2.0. Maintained in tree-sitter-grammars. Grammar path tsv.",
    "upstreamSemver": "1.2.0",
    "version": "git-8a3fa76"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-tsx.wasm"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-typescript.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "tsx/queries/highlights.scm"
      ],
      "tags": [
        "tsx/queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-tsx",
    "language": "tsx",
    "lastUpdated": "2025-01-30",
    "name": "TSX",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-typescript",
    "sourceCommit": "75b3874edb2dc714fb1fd77a32013d0f8699989f",
    "summary": "Real parser repo snapshot. highlights, tags queries. Latest release tag 0.23.2. Official tree-sitter repository. Grammar path tsx.",
    "upstreamSemver": "0.23.2",
    "version": "git-75b3874"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-turtle",
    "language": "turtle",
    "lastUpdated": "2024-07-02",
    "name": "Turtle",
    "owners": [
      "GordianDziwis"
    ],
    "package": "github.com/GordianDziwis/tree-sitter-turtle",
    "sourceCommit": "7f789ea7ef765080f71a298fc96b7c957fa24422",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-7f789ea"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-twig",
    "language": "twig",
    "lastUpdated": "2026-08-31",
    "name": "Twig",
    "owners": [
      "gbprod"
    ],
    "package": "github.com/gbprod/tree-sitter-twig",
    "sourceCommit": "2208d2a3c3ee7ef378e97df2e51c18feb7ee9dfc",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 1.1.0.",
    "upstreamSemver": "1.1.0",
    "version": "git-2208d2a"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-typescript.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-konomanoasa-typescript-typescript",
    "language": "typescript",
    "lastUpdated": "2027-01-01",
    "name": "Typescript",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-typescript",
    "sourceCommit": "e921e4d2f4b87a192968ef18db2f5d80f06106d7",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.6.4.",
    "upstreamSemver": "0.6.4",
    "version": "git-e921e4d"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-tsx.wasm"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-typescript.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "typescript/queries/highlights.scm"
      ],
      "locals": [
        "typescript/queries/locals.scm"
      ],
      "tags": [
        "typescript/queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "locals",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-tree-sitter-typescript-typescript",
    "language": "typescript",
    "lastUpdated": "2025-01-30",
    "name": "TypeScript",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-typescript",
    "sourceCommit": "75b3874edb2dc714fb1fd77a32013d0f8699989f",
    "summary": "Real parser repo snapshot. highlights, locals, tags queries. Latest release tag 0.23.2. Official tree-sitter repository. Grammar path typescript.",
    "upstreamSemver": "0.23.2",
    "version": "git-75b3874"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-typespec",
    "language": "typespec",
    "lastUpdated": "2026-12-07",
    "name": "Typespec",
    "owners": [
      "happenslol"
    ],
    "package": "github.com/happenslol/tree-sitter-typespec",
    "sourceCommit": "6775617c3b7b2fe1bdcd39a14ba7de6c94bb4348",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.0.1.",
    "upstreamSemver": "0.0.1",
    "version": "git-6775617"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-typoscript",
    "language": "typoscript",
    "lastUpdated": "2026-03-23",
    "name": "TypoScript",
    "owners": [
      "Teddytrombone"
    ],
    "package": "github.com/Teddytrombone/tree-sitter-typoscript",
    "sourceCommit": "b5d0162b328ec52cf300054a8a23d47f84f55cb4",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.1.2.",
    "upstreamSemver": "0.1.2",
    "version": "git-b5d0162"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/typst/highlights.scm"
      ],
      "injections": [
        "queries/typst/injections.scm"
      ],
      "locals": [
        "queries/typst/locals.scm"
      ],
      "tags": [
        "queries/typst/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-seniormars-typst-typst",
    "language": "typst",
    "lastUpdated": "2026-07-28",
    "name": "Typst",
    "owners": [
      "SeniorMars"
    ],
    "package": "github.com/SeniorMars/tree-sitter-typst",
    "sourceCommit": "1acd48c90d260bc9f8a99f903d3e2a8031bc7aae",
    "summary": "Real parser repo snapshot. highlights, injections, locals, tags queries. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-1acd48c"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-uben0-typst-typst",
    "language": "typst",
    "lastUpdated": "2024-04-09",
    "name": "Typst",
    "owners": [
      "uben0"
    ],
    "package": "github.com/uben0/tree-sitter-typst",
    "sourceCommit": "13863ddcbaa7b68ee6221cea2e3143415e64aea4",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-13863dd"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-udev",
    "language": "udev",
    "lastUpdated": "2026-12-28",
    "name": "Udev",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-udev",
    "sourceCommit": "f09eda10b15d55620497d788c039a5828c7fd4aa",
    "summary": "Real parser repo snapshot. highlights, injections, tags queries. Latest release tag 0.3.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.3.0",
    "version": "git-f09eda1"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-ungrammar",
    "language": "ungrammar",
    "lastUpdated": "2026-12-28",
    "name": "Ungrammar",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-ungrammar",
    "sourceCommit": "802eabc21601af9041b6e5541ccfe17d5c0124f3",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 0.0.2. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.0.2",
    "version": "git-802eabc"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-unified-diff",
    "language": "unified-diff",
    "lastUpdated": "2026-03-12",
    "name": "UnifiedDiff",
    "owners": [
      "hsaliak"
    ],
    "package": "github.com/hsaliak/tree-sitter-unified-diff",
    "sourceCommit": "95ff5ede9d906914b3393260f938d93bd94de2a4",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-95ff5ed"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-unison.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-unison",
    "language": "unison",
    "lastUpdated": "2026-12-20",
    "name": "Unison",
    "owners": [
      "kylegoetz"
    ],
    "package": "github.com/kylegoetz/tree-sitter-unison",
    "sourceCommit": "b08375429ed3a226fd9ed2376c59960bfd3d70b5",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 2.1.3.",
    "upstreamSemver": "2.1.3",
    "version": "git-b083754"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-usd",
    "language": "usd",
    "lastUpdated": "2026-08-02",
    "name": "Usd",
    "owners": [
      "ColinKennedy"
    ],
    "package": "github.com/ColinKennedy/tree-sitter-usd",
    "sourceCommit": "7bbe1e8dc991bd488e6a96f7931316f55a401589",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.8.0.",
    "upstreamSemver": "0.8.0",
    "version": "git-7bbe1e8"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-jummit-uxntal-uxntal",
    "language": "uxntal",
    "lastUpdated": "2024-03-23",
    "name": "Uxntal",
    "owners": [
      "Jummit"
    ],
    "package": "github.com/Jummit/tree-sitter-uxntal",
    "sourceCommit": "1a44f8d31053096b79c52f10a39da12479edbf64",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-1a44f8d"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [
      "neovim"
    ],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-tree-sitter-grammars-uxntal-uxntal",
    "language": "uxntal",
    "lastUpdated": "2026-12-28",
    "name": "Uxntal",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-uxntal",
    "sourceCommit": "d0d8bb4bbf07129cfab608919b0d4bc601b54532",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 1.0.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "1.0.0",
    "version": "git-d0d8bb4"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-v",
    "language": "v",
    "lastUpdated": "2025-04-25",
    "name": "V",
    "owners": [
      "vlang"
    ],
    "package": "github.com/vlang/v-analyzer",
    "sourceCommit": "59a8889d84a293d7c0366d14c8dbb0eec24fe889",
    "summary": "Pinned in Helix. No bundled query files detected. Grammar path tree_sitter_v.",
    "upstreamSemver": null,
    "version": "git-59a8889"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-vala",
    "language": "vala",
    "lastUpdated": "2026-11-18",
    "name": "Vala",
    "owners": [
      "vala-lang"
    ],
    "package": "github.com/vala-lang/tree-sitter-vala",
    "sourceCommit": "dff1b1cf0c80ce625902b90359dbd50be6bfdbde",
    "summary": "Real parser repo snapshot. highlights, locals queries. Latest release tag 0.53.1.",
    "upstreamSemver": "0.53.1",
    "version": "git-dff1b1c"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-varlink.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-varlink",
    "language": "varlink",
    "lastUpdated": "2026-07-01",
    "name": "Varlink",
    "owners": [
      "bachorp"
    ],
    "package": "github.com/bachorp/tree-sitter-varlink",
    "sourceCommit": "95f420e12b703fdc66cd0c2c46c801fe189a178b",
    "summary": "Real parser repo snapshot. highlights, tags queries. Latest release tag 0.6.1.",
    "upstreamSemver": "0.6.1",
    "version": "git-95f420e"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-vba",
    "language": "vba",
    "lastUpdated": "2026-11-12",
    "name": "VBA",
    "owners": [
      "arrmee-wt"
    ],
    "package": "github.com/arrmee-wt/tree-sitter-vba",
    "sourceCommit": "b9c535fe22f556aa4e7d5ec117f255bc0dea7be1",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 1.0.1.",
    "upstreamSemver": "1.0.1",
    "version": "git-b9c535f"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-vcard",
    "language": "vcard",
    "lastUpdated": "2025-11-22",
    "name": "VCard",
    "owners": [
      "TitouanReal"
    ],
    "package": "github.com/TitouanReal/tree-sitter-vcard",
    "sourceCommit": "8c0777114ca3dea2872809d75a629eac7013a413",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.3.0.",
    "upstreamSemver": "0.3.0",
    "version": "git-8c07771"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-vcl",
    "language": "vcl",
    "lastUpdated": "2026-12-31",
    "name": "VCL",
    "owners": [
      "ntsk"
    ],
    "package": "github.com/ntsk/tree-sitter-vcl",
    "sourceCommit": "7ff4906cf91e1ef9d18c5f40856551054efcfe5d",
    "summary": "Real parser repo snapshot. highlights, tags queries. Latest release tag 0.5.0.",
    "upstreamSemver": "0.5.0",
    "version": "git-7ff4906"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-vento",
    "language": "vento",
    "lastUpdated": "2026-02-23",
    "name": "Vento",
    "owners": [
      "ventojs"
    ],
    "package": "github.com/ventojs/tree-sitter-vento",
    "sourceCommit": "4569bc1fb81f050ca4ef3ceefdd31cfeb35c4f0a",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-4569bc1"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-verilog.wasm"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-verilog",
    "language": "verilog",
    "lastUpdated": "2024-11-11",
    "name": "Verilog",
    "owners": [
      "tree-sitter"
    ],
    "package": "github.com/tree-sitter/tree-sitter-verilog",
    "sourceCommit": "227d277b6a1a5e2bf818d6206935722a7503de08",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 1.0.3. Official tree-sitter repository.",
    "upstreamSemver": "1.0.3",
    "version": "git-227d277"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-vhdl.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/Neovim/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-vhdl",
    "language": "vhdl",
    "lastUpdated": "2026-12-12",
    "name": "Vhdl",
    "owners": [
      "jpt13653903"
    ],
    "package": "github.com/jpt13653903/tree-sitter-vhdl",
    "sourceCommit": "2c1f70a3d2fdfb5828fb87d11df58822a1d642bd",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 2.1.1.",
    "upstreamSemver": "2.1.1",
    "version": "git-2c1f70a"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-vhs",
    "language": "vhs",
    "lastUpdated": "2023-12-04",
    "name": "Vhs",
    "owners": [
      "charmbracelet"
    ],
    "package": "github.com/charmbracelet/tree-sitter-vhs",
    "sourceCommit": "9534865e614c95eb9418e5e73f061c32fa4d9540",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-9534865"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-vim.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-vim",
    "language": "vim",
    "lastUpdated": "2027-01-01",
    "name": "Vim",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-vim",
    "sourceCommit": "c1c86d9eac016c5ae269b2b67fe122a923d66dda",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 1.0.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "1.0.0",
    "version": "git-c1c86d9"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-vimdoc.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/vimdoc/highlights.scm"
      ],
      "injections": [
        "queries/vimdoc/injections.scm"
      ]
    },
    "bundledQueryEditors": [
      "neovim"
    ],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-vimdoc",
    "language": "vimdoc",
    "lastUpdated": "2027-01-01",
    "name": "Vimdoc",
    "owners": [
      "neovim"
    ],
    "package": "github.com/neovim/tree-sitter-vimdoc",
    "sourceCommit": "5fa43410e77e8313e95b15606cc422031fa9f530",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 5.0.0.",
    "upstreamSemver": "5.0.0",
    "version": "git-5fa4341"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-vrl",
    "language": "vrl",
    "lastUpdated": "2026-10-30",
    "name": "Vrl",
    "owners": [
      "belltoy"
    ],
    "package": "github.com/belltoy/tree-sitter-vrl",
    "sourceCommit": "8cf3be35891e366087c01bef55d3fe96750997a5",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 0.2.0.",
    "upstreamSemver": "0.2.0",
    "version": "git-8cf3be3"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-ikatyang-vue-vue",
    "language": "vue",
    "lastUpdated": "2021-04-04",
    "name": "Vue",
    "owners": [
      "ikatyang"
    ],
    "package": "github.com/ikatyang/tree-sitter-vue",
    "sourceCommit": "91fe2754796cd8fba5f229505a23fa08f3546c06",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-91fe275"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-tree-sitter-grammars-vue-vue",
    "language": "vue",
    "lastUpdated": "2026-12-31",
    "name": "Vue",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-vue",
    "sourceCommit": "35c8ebdd9a206da9030c7d275a6c4c69e5e3056d",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.1.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.1.0",
    "version": "git-35c8ebd"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-wast",
    "language": "wast",
    "lastUpdated": "2022-05-17",
    "name": "Wast",
    "owners": [
      "wasm-lsp"
    ],
    "package": "github.com/wasm-lsp/tree-sitter-wasm",
    "sourceCommit": "2ca28a9f9d709847bf7a3de0942a84e912f59088",
    "summary": "Pinned in Helix. No bundled query files detected. Grammar path wast.",
    "upstreamSemver": null,
    "version": "git-2ca28a9"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "tags": [
        "queries/tags.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "tags"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-g-plane-wat-wat",
    "language": "wat",
    "lastUpdated": "2026-02-28",
    "name": "Wat",
    "owners": [
      "g-plane"
    ],
    "package": "github.com/g-plane/tree-sitter-wat",
    "sourceCommit": "e3769473b2d90643d8af500b5cfc2f25a674888a",
    "summary": "Real parser repo snapshot. highlights, tags queries. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-e376947"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-wasm-lsp-wasm-wat",
    "language": "wat",
    "lastUpdated": "2022-05-17",
    "name": "Wat",
    "owners": [
      "wasm-lsp"
    ],
    "package": "github.com/wasm-lsp/tree-sitter-wasm",
    "sourceCommit": "2ca28a9f9d709847bf7a3de0942a84e912f59088",
    "summary": "Pinned in Helix. No bundled query files detected. Grammar path wat.",
    "upstreamSemver": null,
    "version": "git-2ca28a9"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-werk",
    "language": "werk",
    "lastUpdated": "2025-03-19",
    "name": "Werk",
    "owners": [
      "little-bonsai"
    ],
    "package": "github.com/little-bonsai/tree-sitter-werk",
    "sourceCommit": "92b0f7fe98465c4c435794a58e961306193d1c1e",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-92b0f7f"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-wesl",
    "language": "wesl",
    "lastUpdated": "2025-02-14",
    "name": "Wesl",
    "owners": [
      "webgpu-tools"
    ],
    "package": "github.com/webgpu-tools/tree-sitter-wesl",
    "sourceCommit": "94ee6122680ef8ce2173853ca7c99f7aaeeda8ce",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-94ee612"
  },
  {
    "abi": null,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-gpuweb-wgsl-wgsl",
    "language": "wgsl",
    "lastUpdated": "2025-11-27",
    "name": "Wgsl",
    "owners": [
      "gpuweb"
    ],
    "package": "github.com/gpuweb/tree-sitter-wgsl",
    "sourceCommit": "52e3c620a9c316cc8c1d504dd1908eb8cebe255b",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.0.9.",
    "upstreamSemver": "0.0.9",
    "version": "git-52e3c62"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-szebniok-wgsl-wgsl",
    "language": "wgsl",
    "lastUpdated": "2022-07-30",
    "name": "Wgsl",
    "owners": [
      "szebniok"
    ],
    "package": "github.com/szebniok/tree-sitter-wgsl",
    "sourceCommit": "272e89ef2aeac74178edb9db4a83c1ffef80a463",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-272e89e"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-wgsl-bevy",
    "language": "wgsl_bevy",
    "lastUpdated": "2026-12-28",
    "name": "WGSLBevy",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-wgsl-bevy",
    "sourceCommit": "8bd107581a1df765ba609504a8f5def81cc6d7b3",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.1.4. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.1.4",
    "version": "git-8bd1075"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-wikitext",
    "language": "wikitext",
    "lastUpdated": "2025-08-21",
    "name": "Wikitext",
    "owners": [
      "wikimedia"
    ],
    "package": "github.com/wikimedia/tree-sitter-wikitext",
    "sourceCommit": "444214b31695e9dd4d32fb06247397fb8778a9d2",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-444214b"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-wing",
    "language": "wing",
    "lastUpdated": "2024-09-03",
    "name": "Wing",
    "owners": [
      "winglang"
    ],
    "package": "github.com/winglang/tree-sitter-wing",
    "sourceCommit": "76e0c25844a66ebc6e866d690fcc5f4e90698947",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-76e0c25"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-wit.wasm"
      }
    ],
    "bundledQueries": {
      "folds": [
        "queries/folds.scm"
      ],
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "folds",
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-bytecodealliance-wit-wit",
    "language": "wit",
    "lastUpdated": "2026-10-05",
    "name": "Wit",
    "owners": [
      "bytecodealliance"
    ],
    "package": "github.com/bytecodealliance/tree-sitter-wit",
    "sourceCommit": "f777cdbe11281ccc68ffa30bd7ea34cdf4ddbec6",
    "summary": "Real parser repo snapshot. folds, highlights, injections queries. Latest release tag 1.4.0.",
    "upstreamSemver": "1.4.0",
    "version": "git-f777cdb"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-hh9527-wit-wit",
    "language": "wit",
    "lastUpdated": "2022-10-31",
    "name": "Wit",
    "owners": [
      "hh9527"
    ],
    "package": "github.com/hh9527/tree-sitter-wit",
    "sourceCommit": "c917790ab9aec50c5fd664cbfad8dd45110cfff3",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-c917790"
  },
  {
    "abi": null,
    "artifacts": [],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": false,
      "wasm": false
    },
    "id": "parser-wren",
    "language": "wren",
    "lastUpdated": null,
    "name": "Wren",
    "owners": [
      "~jummit"
    ],
    "package": "git.sr.ht/~jummit/tree-sitter-wren",
    "sourceCommit": "6748694be32f11e7ec6b5faeb1b48ca6156d4e06",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-6748694"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-wxml",
    "language": "wxml",
    "lastUpdated": "2026-08-21",
    "name": "Wxml",
    "owners": [
      "BlockLune"
    ],
    "package": "github.com/BlockLune/tree-sitter-wxml",
    "sourceCommit": "1cc1761c8c11cacab5516dbe64e20ee689aa4428",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-1cc1761"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-xcompose.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-xcompose",
    "language": "xcompose",
    "lastUpdated": "2026-12-28",
    "name": "XCompose",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-xcompose",
    "sourceCommit": "36f3c4fa6a1b45afa1b1fa351eadfb7127b8cccb",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.4.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.4.0",
    "version": "git-36f3c4f"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-xit",
    "language": "xit",
    "lastUpdated": "2022-04-18",
    "name": "Xit",
    "owners": [
      "synaptiko"
    ],
    "package": "github.com/synaptiko/tree-sitter-xit",
    "sourceCommit": "7d7902456061bc2ad21c64c44054f67b5515734c",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-7d79024"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-renjisann-xml-xml",
    "language": "xml",
    "lastUpdated": "2023-01-17",
    "name": "Xml",
    "owners": [
      "RenjiSann"
    ],
    "package": "github.com/RenjiSann/tree-sitter-xml",
    "sourceCommit": "48a7c2b6fb9d515577e115e6788937e837815651",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-48a7c2b"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-xml.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-konomanoasa-xml-xml",
    "language": "xml",
    "lastUpdated": "2027-01-01",
    "name": "Xml",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-xml",
    "sourceCommit": "8be8b01097af391a3d58c0af5f9fe69738da92ae",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.6.3.",
    "upstreamSemver": "0.6.3",
    "version": "git-8be8b01"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-panicinc-xml-xml",
    "language": "xml",
    "lastUpdated": "2025-04-22",
    "name": "XML",
    "owners": [
      "panicinc"
    ],
    "package": "github.com/panicinc/tree-sitter-xml",
    "sourceCommit": "53dfc22f454c18be9f1852b473044346480666be",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.1.0.",
    "upstreamSemver": "0.1.0",
    "version": "git-53dfc22"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-dtd.wasm"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-xml.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "xml/queries/xml/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-tree-sitter-grammars-xml-xml",
    "language": "xml",
    "lastUpdated": "2026-12-28",
    "name": "XML",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-xml",
    "sourceCommit": "e1c7ecca3858f3b014a5ac010eb297dea3d931f7",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.7.0. Maintained in tree-sitter-grammars. Grammar path xml.",
    "upstreamSemver": "0.7.0",
    "version": "git-e1c7ecc"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-xml-django",
    "language": "xml_django",
    "lastUpdated": "2026-12-21",
    "name": "XmlDjango",
    "owners": [
      "kraken-tech"
    ],
    "package": "github.com/kraken-tech/tree-sitter-xml-django",
    "sourceCommit": "25653f171c6ec05b026475100968405680da17fb",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.3.0.",
    "upstreamSemver": "0.3.0",
    "version": "git-25653f1"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-xo",
    "language": "xo",
    "lastUpdated": "2026-12-09",
    "name": "Xo",
    "owners": [
      "xo-lang"
    ],
    "package": "github.com/xo-lang/tree-sitter-xo",
    "sourceCommit": "9e3fd02faa7794bac60a9baceded5dbcc280e4b7",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 0.1.1.",
    "upstreamSemver": "0.1.1",
    "version": "git-9e3fd02"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-xresources.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/xresources/highlights.scm"
      ],
      "injections": [
        "queries/xresources/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-xresources",
    "language": "xresources",
    "lastUpdated": "2026-10-07",
    "name": "Xresources",
    "owners": [
      "ValdezFOmar"
    ],
    "package": "github.com/ValdezFOmar/tree-sitter-xresources",
    "sourceCommit": "09ba29084c5806adde4208e71ebb5ed165afaf56",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 1.0.0.",
    "upstreamSemver": "1.0.0",
    "version": "git-09ba290"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-xtc",
    "language": "xtc",
    "lastUpdated": "2024-04-15",
    "name": "Xtc",
    "owners": [
      "Alexis-Lapierre"
    ],
    "package": "github.com/Alexis-Lapierre/tree-sitter-xtc",
    "sourceCommit": "7bc11b736250c45e25cfb0215db2f8393779957e",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-7bc11b7"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-xwiki",
    "language": "xwiki",
    "lastUpdated": "2026-06-19",
    "name": "Xwiki",
    "owners": [
      "battesonb"
    ],
    "package": "github.com/battesonb/tree-sitter-xwiki",
    "sourceCommit": "58010c62c63fabbf5a94762bfa8849d4733d1f6c",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-58010c6"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-ikatyang-yaml-yaml",
    "language": "yaml",
    "lastUpdated": "2021-05-11",
    "name": "Yaml",
    "owners": [
      "ikatyang"
    ],
    "package": "github.com/ikatyang/tree-sitter-yaml",
    "sourceCommit": "0e36bed171768908f331ff7dff9d956bae016efb",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-0e36bed"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-yaml.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-konomanoasa-yaml-yaml",
    "language": "yaml",
    "lastUpdated": "2027-01-01",
    "name": "Yaml",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-yaml",
    "sourceCommit": "9df90e1645b8339a9b3765a9429550641e23ca23",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.14.3.",
    "upstreamSemver": "0.14.3",
    "version": "git-9df90e1"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-yaml.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-tree-sitter-grammars-yaml-yaml",
    "language": "yaml",
    "lastUpdated": "2026-12-30",
    "name": "YAML",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-yaml",
    "sourceCommit": "53883504a69172b4d9e94684ebeacf0b53dc1d83",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.8.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.8.0",
    "version": "git-5388350"
  },
  {
    "abi": 13,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-yang",
    "language": "yang",
    "lastUpdated": "2022-11-21",
    "name": "Yang",
    "owners": [
      "Hubro"
    ],
    "package": "github.com/Hubro/tree-sitter-yang",
    "sourceCommit": "2c0e6be8dd4dcb961c345fa35c309ad4f5bd3502",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-2c0e6be"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-yara",
    "language": "yara",
    "lastUpdated": "2024-12-12",
    "name": "Yara",
    "owners": [
      "egibs"
    ],
    "package": "github.com/egibs/tree-sitter-yara",
    "sourceCommit": "eb3ede203275c38000177f72ec0f9965312806ef",
    "summary": "Pinned in Helix. No bundled query files detected.",
    "upstreamSemver": null,
    "version": "git-eb3ede2"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ],
      "locals": [
        "queries/locals.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections",
      "locals"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-yuck",
    "language": "yuck",
    "lastUpdated": "2026-12-28",
    "name": "Yuck",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-yuck",
    "sourceCommit": "ef16b258ed48d6d8d630568417726bd4d1cd3c28",
    "summary": "Real parser repo snapshot. highlights, injections, locals queries. Latest release tag 0.0.2. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "0.0.2",
    "version": "git-ef16b25"
  },
  {
    "abi": null,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-zathurarc",
    "language": "zathurarc",
    "lastUpdated": "2026-10-30",
    "name": "Zathurarc",
    "owners": [
      "Freed-Wu"
    ],
    "package": "github.com/Freed-Wu/tree-sitter-zathurarc",
    "sourceCommit": "5ba144ba47c12ad5efe32142b5fc1b871fafb116",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.1.7.",
    "upstreamSemver": "0.1.7",
    "version": "git-5ba144b"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-zig.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ],
      "injections": [
        "queries/injections.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights",
      "injections"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-zig",
    "language": "zig",
    "lastUpdated": "2026-12-30",
    "name": "Zig",
    "owners": [
      "tree-sitter-grammars"
    ],
    "package": "github.com/tree-sitter-grammars/tree-sitter-zig",
    "sourceCommit": "6cf5c45cdfeaf7cb2691fb35927b4794380ae1f6",
    "summary": "Real parser repo snapshot. highlights, injections queries. Latest release tag 2.0.0. Maintained in tree-sitter-grammars.",
    "upstreamSemver": "2.0.0",
    "version": "git-6cf5c45"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-ziggy",
    "language": "ziggy",
    "lastUpdated": "2026-10-28",
    "name": "Ziggy",
    "owners": [
      "kristoff-it"
    ],
    "package": "github.com/kristoff-it/ziggy",
    "sourceCommit": "7fc62a537ba3e3a84287025b5b794e0cfaadef2f",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected. Grammar path tree-sitter-ziggy.",
    "upstreamSemver": null,
    "version": "git-7fc62a5"
  },
  {
    "abi": 14,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": false,
      "sourceArchive": true,
      "wasm": false
    },
    "id": "parser-ziggy-schema",
    "language": "ziggy_schema",
    "lastUpdated": "2026-10-28",
    "name": "Ziggy Schema",
    "owners": [
      "kristoff-it"
    ],
    "package": "github.com/kristoff-it/ziggy",
    "sourceCommit": "7fc62a537ba3e3a84287025b5b794e0cfaadef2f",
    "summary": "Pinned in nvim-treesitter. No bundled query files detected. Grammar path tree-sitter-ziggy-schema.",
    "upstreamSemver": null,
    "version": "git-7fc62a5"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-zsh.wasm"
      }
    ],
    "bundledQueries": {},
    "bundledQueryEditors": [],
    "bundledQueryKinds": [],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-georgeharker-zsh-zsh",
    "language": "zsh",
    "lastUpdated": "2026-11-17",
    "name": "Zsh",
    "owners": [
      "georgeharker"
    ],
    "package": "github.com/georgeharker/tree-sitter-zsh",
    "sourceCommit": "77eee01fa3226133e7ae49c2297de558ebb75df0",
    "summary": "Real parser repo snapshot. No bundled query files detected. Latest release tag 0.64.3.",
    "upstreamSemver": "0.64.3",
    "version": "git-77eee01"
  },
  {
    "abi": 15,
    "artifacts": [
      {
        "format": "tar.gz",
        "kind": "source-archive"
      },
      {
        "format": "wasm",
        "kind": "release-asset",
        "name": "tree-sitter-zsh.wasm"
      }
    ],
    "bundledQueries": {
      "highlights": [
        "queries/highlights.scm"
      ]
    },
    "bundledQueryEditors": [],
    "bundledQueryKinds": [
      "highlights"
    ],
    "capabilities": {
      "buildFromSource": true,
      "customScanner": true,
      "sourceArchive": true,
      "wasm": true
    },
    "id": "parser-konomanoasa-zsh-zsh",
    "language": "zsh",
    "lastUpdated": "2027-01-01",
    "name": "Zsh",
    "owners": [
      "konomanoasa"
    ],
    "package": "github.com/konomanoasa/tree-sitter-zsh",
    "sourceCommit": "18f6cfc2e4cb9c0a99ffee31db5539fe4535c182",
    "summary": "Real parser repo snapshot. highlights queries. Latest release tag 0.14.3.",
    "upstreamSemver": "0.14.3",
    "version": "git-18f6cfc"
  }
];
