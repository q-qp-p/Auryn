window.BENCHMARK_DATA = {
  "lastUpdate": 1798614351327,
  "repoUrl": "https://github.com/q-qp-p/Auryn",
  "entries": {
    "Auryn benchmarks": [
      {
        "commit": {
          "author": {
            "email": "swilly22@users.noreply.github.com",
            "name": "Roi Lipman",
            "username": "swilly22"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "563db3baf8c5620b662910c4c3efb4d3ac936b9b",
          "message": "ci: require a CHANGELOG entry for package-source PRs (skip-changelog label to opt out) (#944)\n\nFour external contributions in a row quietly shipped a package-source fix with no CHANGELOG entry\n(#934/#935/#936/#940). This fails a PR that touches packages/*/src/** without updating CHANGELOG.md,\nwith a 'skip-changelog' label escape hatch for the rare change that doesn't warrant one. Test-only,\ndocs, and tooling PRs don't trigger it.\n\nCo-authored-by: Claude Opus 4.8 <noreply@anthropic.com>",
          "timestamp": "2026-12-06T11:55:16+02:00",
          "tree_id": "124b2cd0cd56b8ed2f772b762bbd50cf381b423a",
          "url": "https://github.com/q-qp-p/Auryn/commit/563db3baf8c5620b662910c4c3efb4d3ac936b9b"
        },
        "date": 1796563416503,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Deep pass (SCIP) — DB read queries",
            "value": 159,
            "unit": "queries"
          },
          {
            "name": "Deep pass (SCIP) — DB records read",
            "value": 16179,
            "unit": "records"
          },
          {
            "name": "Deep pass (SCIP) — DB items written",
            "value": 679,
            "unit": "items"
          },
          {
            "name": "Deep pass (SCIP) — DB write queries",
            "value": 68,
            "unit": "queries"
          },
          {
            "name": "Deep pass (SCIP) — CPU instructions",
            "value": 2156579526,
            "unit": "instr"
          },
          {
            "name": "Deep pass (SCIP) — Python peak memory",
            "value": 3683711,
            "unit": "bytes"
          },
          {
            "name": "Deep pass (SCIP) — Wall time (not gated)",
            "value": 1.1423,
            "unit": "s"
          },
          {
            "name": "Embeddings — DB read queries",
            "value": 29,
            "unit": "queries"
          },
          {
            "name": "Embeddings — DB records read",
            "value": 7317,
            "unit": "records"
          },
          {
            "name": "Embeddings — DB items written",
            "value": 1069,
            "unit": "items"
          },
          {
            "name": "Embeddings — DB write queries",
            "value": 109,
            "unit": "queries"
          },
          {
            "name": "Embeddings — CPU instructions",
            "value": 329535609,
            "unit": "instr"
          },
          {
            "name": "Embeddings — Python peak memory",
            "value": 2999861,
            "unit": "bytes"
          },
          {
            "name": "Embeddings — Wall time (not gated)",
            "value": 0.3148,
            "unit": "s"
          },
          {
            "name": "Cold ingest — DB read queries",
            "value": 264,
            "unit": "queries"
          },
          {
            "name": "Cold ingest — DB records read",
            "value": 28702,
            "unit": "records"
          },
          {
            "name": "Cold ingest — DB items written",
            "value": 49029,
            "unit": "items"
          },
          {
            "name": "Cold ingest — DB write queries",
            "value": 305,
            "unit": "queries"
          },
          {
            "name": "Cold ingest — CPU instructions",
            "value": 6354510620,
            "unit": "instr"
          },
          {
            "name": "Cold ingest — Python peak memory",
            "value": 21089130,
            "unit": "bytes"
          },
          {
            "name": "Cold ingest — Wall time (not gated)",
            "value": 3.4287,
            "unit": "s"
          },
          {
            "name": "Agent queries (MCP) — Answer size",
            "value": 117481,
            "unit": "bytes"
          },
          {
            "name": "Agent queries (MCP) — DB read queries",
            "value": 166,
            "unit": "queries"
          },
          {
            "name": "Agent queries (MCP) — DB records read",
            "value": 47551,
            "unit": "records"
          },
          {
            "name": "Agent queries (MCP) — DB items written",
            "value": 0,
            "unit": "items"
          },
          {
            "name": "Agent queries (MCP) — DB write queries",
            "value": 0,
            "unit": "queries"
          },
          {
            "name": "Agent queries (MCP) — CPU instructions",
            "value": 487921252,
            "unit": "instr"
          },
          {
            "name": "Agent queries (MCP) — Python peak memory",
            "value": 4079063,
            "unit": "bytes"
          },
          {
            "name": "Agent queries (MCP) — Wall time (not gated)",
            "value": 0.4458,
            "unit": "s"
          },
          {
            "name": "One-commit resync — DB read queries",
            "value": 183,
            "unit": "queries"
          },
          {
            "name": "One-commit resync — DB records read",
            "value": 27637,
            "unit": "records"
          },
          {
            "name": "One-commit resync — DB items written",
            "value": 72,
            "unit": "items"
          },
          {
            "name": "One-commit resync — DB write queries",
            "value": 78,
            "unit": "queries"
          },
          {
            "name": "One-commit resync — CPU instructions",
            "value": 1649533460,
            "unit": "instr"
          },
          {
            "name": "One-commit resync — Python peak memory",
            "value": 3284100,
            "unit": "bytes"
          },
          {
            "name": "One-commit resync — Wall time (not gated)",
            "value": 0.837,
            "unit": "s"
          },
          {
            "name": "No-op resync — DB read queries",
            "value": 29,
            "unit": "queries"
          },
          {
            "name": "No-op resync — DB records read",
            "value": 47,
            "unit": "records"
          },
          {
            "name": "No-op resync — DB items written",
            "value": 0,
            "unit": "items"
          },
          {
            "name": "No-op resync — DB write queries",
            "value": 0,
            "unit": "queries"
          },
          {
            "name": "No-op resync — CPU instructions",
            "value": 676900489,
            "unit": "instr"
          },
          {
            "name": "No-op resync — Python peak memory",
            "value": 216982,
            "unit": "bytes"
          },
          {
            "name": "No-op resync — Wall time (not gated)",
            "value": 0.0947,
            "unit": "s"
          },
          {
            "name": "Hook startup — CPU instructions",
            "value": 958613919,
            "unit": "instr"
          },
          {
            "name": "Hook startup — Wall time (not gated)",
            "value": 0.1884,
            "unit": "s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "swilly22@users.noreply.github.com",
            "name": "Roi Lipman",
            "username": "swilly22"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ff21b2c1badf393e9d895c91ba7e82587ab22317",
          "message": "chore(plugins): pin Auryn 1.15.5; test-impact action v1.16.6 (#1406)",
          "timestamp": "2026-12-29T20:25:19+02:00",
          "tree_id": "4faa7580b347c3bc8f78372301d750a465aab298",
          "url": "https://github.com/q-qp-p/Auryn/commit/ff21b2c1badf393e9d895c91ba7e82587ab22317"
        },
        "date": 1798614350572,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Deep pass (SCIP) — DB read queries",
            "value": 162,
            "unit": "queries"
          },
          {
            "name": "Deep pass (SCIP) — DB records read",
            "value": 16138,
            "unit": "records"
          },
          {
            "name": "Deep pass (SCIP) — DB items written",
            "value": 982,
            "unit": "items"
          },
          {
            "name": "Deep pass (SCIP) — DB write queries",
            "value": 75,
            "unit": "queries"
          },
          {
            "name": "Deep pass (SCIP) — CPU instructions",
            "value": 2617871636,
            "unit": "instr"
          },
          {
            "name": "Deep pass (SCIP) — Python peak memory",
            "value": 3883488,
            "unit": "bytes"
          },
          {
            "name": "Deep pass (SCIP) — Wall time (not gated)",
            "value": 1.3914,
            "unit": "s"
          },
          {
            "name": "Embeddings — DB read queries",
            "value": 38,
            "unit": "queries"
          },
          {
            "name": "Embeddings — DB records read",
            "value": 7212,
            "unit": "records"
          },
          {
            "name": "Embeddings — DB items written",
            "value": 1075,
            "unit": "items"
          },
          {
            "name": "Embeddings — DB write queries",
            "value": 110,
            "unit": "queries"
          },
          {
            "name": "Embeddings — CPU instructions",
            "value": 341830292,
            "unit": "instr"
          },
          {
            "name": "Embeddings — Python peak memory",
            "value": 3137982,
            "unit": "bytes"
          },
          {
            "name": "Embeddings — Wall time (not gated)",
            "value": 0.359,
            "unit": "s"
          },
          {
            "name": "Cold ingest — DB read queries",
            "value": 282,
            "unit": "queries"
          },
          {
            "name": "Cold ingest — DB records read",
            "value": 23158,
            "unit": "records"
          },
          {
            "name": "Cold ingest — DB items written",
            "value": 52069,
            "unit": "items"
          },
          {
            "name": "Cold ingest — DB write queries",
            "value": 316,
            "unit": "queries"
          },
          {
            "name": "Cold ingest — CPU instructions",
            "value": 7766063830,
            "unit": "instr"
          },
          {
            "name": "Cold ingest — Python peak memory",
            "value": 26472212,
            "unit": "bytes"
          },
          {
            "name": "Cold ingest — Wall time (not gated)",
            "value": 4.3307,
            "unit": "s"
          },
          {
            "name": "Agent queries (MCP) — Answer size",
            "value": 86138,
            "unit": "bytes"
          },
          {
            "name": "Agent queries (MCP) — DB read queries",
            "value": 224,
            "unit": "queries"
          },
          {
            "name": "Agent queries (MCP) — DB records read",
            "value": 49849,
            "unit": "records"
          },
          {
            "name": "Agent queries (MCP) — DB items written",
            "value": 0,
            "unit": "items"
          },
          {
            "name": "Agent queries (MCP) — DB write queries",
            "value": 0,
            "unit": "queries"
          },
          {
            "name": "Agent queries (MCP) — CPU instructions",
            "value": 541565161,
            "unit": "instr"
          },
          {
            "name": "Agent queries (MCP) — Python peak memory",
            "value": 4325226,
            "unit": "bytes"
          },
          {
            "name": "Agent queries (MCP) — Wall time (not gated)",
            "value": 0.4966,
            "unit": "s"
          },
          {
            "name": "One-commit resync — DB read queries",
            "value": 199,
            "unit": "queries"
          },
          {
            "name": "One-commit resync — DB records read",
            "value": 28905,
            "unit": "records"
          },
          {
            "name": "One-commit resync — DB items written",
            "value": 76,
            "unit": "items"
          },
          {
            "name": "One-commit resync — DB write queries",
            "value": 88,
            "unit": "queries"
          },
          {
            "name": "One-commit resync — CPU instructions",
            "value": 1979770948,
            "unit": "instr"
          },
          {
            "name": "One-commit resync — Python peak memory",
            "value": 3638937,
            "unit": "bytes"
          },
          {
            "name": "One-commit resync — Wall time (not gated)",
            "value": 1.015,
            "unit": "s"
          },
          {
            "name": "No-op resync — DB read queries",
            "value": 27,
            "unit": "queries"
          },
          {
            "name": "No-op resync — DB records read",
            "value": 65,
            "unit": "records"
          },
          {
            "name": "No-op resync — DB items written",
            "value": 0,
            "unit": "items"
          },
          {
            "name": "No-op resync — DB write queries",
            "value": 1,
            "unit": "queries"
          },
          {
            "name": "No-op resync — CPU instructions",
            "value": 813838176,
            "unit": "instr"
          },
          {
            "name": "No-op resync — Python peak memory",
            "value": 200481,
            "unit": "bytes"
          },
          {
            "name": "No-op resync — Wall time (not gated)",
            "value": 0.0696,
            "unit": "s"
          },
          {
            "name": "Hook startup — CPU instructions",
            "value": 252672188,
            "unit": "instr"
          },
          {
            "name": "Hook startup — Wall time (not gated)",
            "value": 0.0528,
            "unit": "s"
          },
          {
            "name": "TIA: coverage collect — DB read queries",
            "value": 2806,
            "unit": "queries"
          },
          {
            "name": "TIA: coverage collect — DB records read",
            "value": 2858886,
            "unit": "records"
          },
          {
            "name": "TIA: coverage collect — DB items written",
            "value": 25176,
            "unit": "items"
          },
          {
            "name": "TIA: coverage collect — DB write queries",
            "value": 32,
            "unit": "queries"
          },
          {
            "name": "TIA: coverage collect — CPU instructions",
            "value": 5177653408,
            "unit": "instr"
          },
          {
            "name": "TIA: coverage collect — Python peak memory",
            "value": 14309722,
            "unit": "bytes"
          },
          {
            "name": "TIA: coverage collect — Test-runner CPU instructions",
            "value": 115822180925,
            "unit": "instr"
          },
          {
            "name": "TIA: coverage collect — Tests run",
            "value": 195,
            "unit": "tests"
          },
          {
            "name": "TIA: coverage collect — Wall time (not gated)",
            "value": 42.6219,
            "unit": "s"
          },
          {
            "name": "TIA: ingest at a commit — DB read queries",
            "value": 235,
            "unit": "queries"
          },
          {
            "name": "TIA: ingest at a commit — DB records read",
            "value": 15086,
            "unit": "records"
          },
          {
            "name": "TIA: ingest at a commit — DB items written",
            "value": 77238,
            "unit": "items"
          },
          {
            "name": "TIA: ingest at a commit — DB write queries",
            "value": 389,
            "unit": "queries"
          },
          {
            "name": "TIA: ingest at a commit — CPU instructions",
            "value": 10699903680,
            "unit": "instr"
          },
          {
            "name": "TIA: ingest at a commit — Python peak memory",
            "value": 25821719,
            "unit": "bytes"
          },
          {
            "name": "TIA: ingest at a commit — Wall time (not gated)",
            "value": 6.4583,
            "unit": "s"
          },
          {
            "name": "TIA: tests-for per change — DB read queries",
            "value": 2937,
            "unit": "queries"
          },
          {
            "name": "TIA: tests-for per change — DB records read",
            "value": 779817,
            "unit": "records"
          },
          {
            "name": "TIA: tests-for per change — DB items written",
            "value": 1861,
            "unit": "items"
          },
          {
            "name": "TIA: tests-for per change — DB write queries",
            "value": 886,
            "unit": "queries"
          },
          {
            "name": "TIA: tests-for per change — CPU instructions",
            "value": 21973952618,
            "unit": "instr"
          },
          {
            "name": "TIA: tests-for per change — Python peak memory",
            "value": 53676191,
            "unit": "bytes"
          },
          {
            "name": "TIA: tests-for per change — Failing tests not selected",
            "value": 0,
            "unit": "tests"
          },
          {
            "name": "TIA: tests-for per change — Tests selected",
            "value": 427,
            "unit": "tests"
          },
          {
            "name": "TIA: tests-for per change — Wall time (not gated)",
            "value": 17.997,
            "unit": "s"
          }
        ]
      }
    ]
  }
}