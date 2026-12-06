window.BENCHMARK_DATA = {
  "lastUpdate": 1796563417001,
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
      }
    ]
  }
}