window.BENCHMARK_DATA = {
  "lastUpdate": 1796868068516,
  "repoUrl": "https://github.com/ozooma10/osf-cbpc",
  "entries": {
    "OSF CBPC": [
      {
        "commit": {
          "author": {
            "email": "98544147+ozooma10@users.noreply.github.com",
            "name": "ozooma10",
            "username": "ozooma10"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "93dec5f3ea95b521cfd46ca3d252bc730a618ba2",
          "message": "Merge pull request #2 from ozooma10/fix/gh-pages-deploy-concurrency\n\nci(bench): serialize gh-pages publishing to fix wedged Pages deploys",
          "timestamp": "2026-06-16T12:58:11-04:00",
          "tree_id": "587728b40be0ff2c2514845bd372e80f3b9ff24a",
          "url": "https://github.com/ozooma10/osf-cbpc/commit/93dec5f3ea95b521cfd46ca3d252bc730a618ba2"
        },
        "date": 1781629145694,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "solver/player (5 bones, scatter)",
            "value": 50.4104,
            "range": "± 6.09",
            "unit": "ns/bone",
            "extra": "median 50.56 ns, mean 51.12 ns"
          },
          {
            "name": "solver/crowd (M2-scale)",
            "value": 50.2943,
            "range": "± 15.90",
            "unit": "ns/bone",
            "extra": "median 50.50 ns, mean 51.06 ns"
          },
          {
            "name": "registry/current   1-thread",
            "value": 40.4008,
            "range": "± 0.00",
            "unit": "ns/lookup",
            "extra": "median 40.40 ns, mean 40.40 ns"
          },
          {
            "name": "registry/snapshot  1-thread",
            "value": 1.8472,
            "range": "± 0.00",
            "unit": "ns/lookup",
            "extra": "median 1.85 ns, mean 1.85 ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "98544147+ozooma10@users.noreply.github.com",
            "name": "ozooma10",
            "username": "ozooma10"
          },
          "committer": {
            "email": "98544147+ozooma10@users.noreply.github.com",
            "name": "ozooma10",
            "username": "ozooma10"
          },
          "distinct": true,
          "id": "06da845d654e0a8c0073abf29443eac1d4eaeb24",
          "message": "update bench.yml",
          "timestamp": "2026-06-16T16:09:12-04:00",
          "tree_id": "327683b86ebcce175abba57b7a8c78dc79fff154",
          "url": "https://github.com/ozooma10/osf-cbpc/commit/06da845d654e0a8c0073abf29443eac1d4eaeb24"
        },
        "date": 1781640597229,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "solver/player (5 bones, scatter)",
            "value": 62.2656,
            "range": "± 3.76",
            "unit": "ns/bone",
            "extra": "median 62.66 ns, mean 63.02 ns"
          },
          {
            "name": "solver/crowd (M2-scale)",
            "value": 61.0877,
            "range": "± 15.32",
            "unit": "ns/bone",
            "extra": "median 61.20 ns, mean 61.62 ns"
          },
          {
            "name": "registry/current   1-thread",
            "value": 31.3142,
            "range": "± 0",
            "unit": "ns/lookup",
            "extra": "median 31.31 ns, mean 31.31 ns"
          },
          {
            "name": "registry/snapshot  1-thread",
            "value": 1.4188,
            "range": "± 0",
            "unit": "ns/lookup",
            "extra": "median 1.42 ns, mean 1.42 ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "98544147+ozooma10@users.noreply.github.com",
            "name": "ozooma10",
            "username": "ozooma10"
          },
          "committer": {
            "email": "98544147+ozooma10@users.noreply.github.com",
            "name": "ozooma10",
            "username": "ozooma10"
          },
          "distinct": true,
          "id": "4a33ce2bcad431213a52e2bd40b543193bd5d35a",
          "message": "Marshal PhysicsManager actor refresh onto BSService::TaskQueue",
          "timestamp": "2026-12-09T20:57:05-05:00",
          "tree_id": "872860295c0e9e12d6d16402b41e03ab7adde757",
          "url": "https://github.com/ozooma10/osf-cbpc/commit/4a33ce2bcad431213a52e2bd40b543193bd5d35a"
        },
        "date": 1796868068028,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "solver/player (5 bones, scatter)",
            "value": 88.3356,
            "range": "± 6.55",
            "unit": "ns/bone",
            "extra": "median 89.65 ns, mean 89.76 ns"
          },
          {
            "name": "solver/crowd (M2-scale)",
            "value": 86.6663,
            "range": "± 4.66",
            "unit": "ns/bone",
            "extra": "median 86.99 ns, mean 87.16 ns"
          },
          {
            "name": "registry/current   1-thread",
            "value": 31.0281,
            "range": "± 0",
            "unit": "ns/lookup",
            "extra": "median 31.03 ns, mean 31.03 ns"
          },
          {
            "name": "registry/snapshot  1-thread",
            "value": 1.2498,
            "range": "± 0",
            "unit": "ns/lookup",
            "extra": "median 1.25 ns, mean 1.25 ns"
          }
        ]
      }
    ]
  }
}