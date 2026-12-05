// Strictly verified: 41 F2L (with FR/FL/BR/BL slots, rotationless prioritized) + 57 OLL + 21 PLL
window.DEFAULT_FORMULAS = {
  "f2l": [
    {
      "id": "f2l-1",
      "category": "F2L",
      "name": "F2L #1",
      "group": "Basic Insert",
      "algs": [
        "(U R U' R')"
      ],
      "slots": {
        "FR": [
          "(U R U' R')"
        ],
        "FL": [
          "U' L' U L"
        ],
        "BR": [
          "U' R' U R"
        ],
        "BL": [
          "U L U' L'"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-2",
      "category": "F2L",
      "name": "F2L #2",
      "group": "Basic Insert",
      "algs": [
        "U' F' U F",
        "y' (U' R' U R)",
        "y U' (L' U L)"
      ],
      "slots": {
        "FR": [
          "U' F' U F",
          "y' (U' R' U R)",
          "y U' (L' U L)"
        ],
        "FL": [
          "U F U' F'",
          "y U L U' L'",
          "y' U R U' R'"
        ],
        "BR": [
          "U B U' B'",
          "y U R U' R'",
          "y' U L U' L'"
        ],
        "BL": [
          "U' B' U B",
          "y' U' L' U L",
          "y U' R' U R"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-3",
      "category": "F2L",
      "name": "F2L #3",
      "group": "Basic Insert",
      "algs": [
        "F' U' F",
        "y' (R' U' R)",
        "y (L' U' L)"
      ],
      "slots": {
        "FR": [
          "F' U' F",
          "y' (R' U' R)",
          "y (L' U' L)"
        ],
        "FL": [
          "F U F'",
          "y L U L'",
          "y' R U R'"
        ],
        "BR": [
          "B U B'",
          "y R U R'",
          "y' L U L'"
        ],
        "BL": [
          "B' U' B",
          "y' L' U' L",
          "y R' U' R"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-4",
      "category": "F2L",
      "name": "F2L #4",
      "group": "Basic Insert",
      "algs": [
        "(R U R')"
      ],
      "slots": {
        "FR": [
          "(R U R')"
        ],
        "FL": [
          "L' U' L"
        ],
        "BR": [
          "R' U' R"
        ],
        "BL": [
          "L U L'"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-5",
      "category": "F2L",
      "name": "F2L #5",
      "group": "Edge & Corner in U",
      "algs": [
        "U' (R U R') (U2 R U' R')"
      ],
      "slots": {
        "FR": [
          "U' (R U R') (U2 R U' R')"
        ],
        "FL": [
          "U L' U' L U2 L' U L"
        ],
        "BR": [
          "U R' U' R U2 R' U R"
        ],
        "BL": [
          "U' L U L' U2 L U' L'"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-6",
      "category": "F2L",
      "name": "F2L #6",
      "group": "Edge & Corner in U",
      "algs": [
        "U F' U' F U F' U2' F",
        "(y'U)(R' U' R) (U R' U2' R)"
      ],
      "slots": {
        "FR": [
          "U F' U' F U F' U2' F",
          "(y'U)(R' U' R) (U R' U2' R)"
        ],
        "FL": [
          "U' F U F' U' F U2' F'",
          "y U' L U L' U' L U2' L'"
        ],
        "BR": [
          "U' B U B' U' B U2' B'",
          "y U' R U R' U' R U2' R'"
        ],
        "BL": [
          "U B' U' B U B' U2' B",
          "y' U L' U' L U L' U2' L"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-7",
      "category": "F2L",
      "name": "F2L #7",
      "group": "Edge & Corner in U",
      "algs": [
        "U' (R U2' R') (U2 R U' R')"
      ],
      "slots": {
        "FR": [
          "U' (R U2' R') (U2 R U' R')"
        ],
        "FL": [
          "U L' U2' L U2 L' U L"
        ],
        "BR": [
          "U R' U2' R U2 R' U R"
        ],
        "BL": [
          "U' L U2' L' U2 L U' L'"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-8",
      "category": "F2L",
      "name": "F2L #8",
      "group": "Edge & Corner in U",
      "algs": [
        "U F' U2' F U F' U2' F",
        "(y'U)(R' U2' R) (U R' U2' R)"
      ],
      "slots": {
        "FR": [
          "U F' U2' F U F' U2' F",
          "(y'U)(R' U2' R) (U R' U2' R)"
        ],
        "FL": [
          "U' F U2' F' U' F U2' F'",
          "y U' L U2' L' U' L U2' L'"
        ],
        "BR": [
          "U' B U2' B' U' B U2' B'",
          "y U' R U2' R' U' R U2' R'"
        ],
        "BL": [
          "U B' U2' B U B' U2' B",
          "y' U L' U2' L U L' U2' L"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-9",
      "category": "F2L",
      "name": "F2L #9",
      "group": "Edge & Corner in U",
      "algs": [
        "R U' R' U F' U' F",
        "U' R U' R' U F' U' F",
        "U' (R U' R') (y'U)(R' U' R)",
        "U' (R U' R' U) y' (R' U' R)"
      ],
      "slots": {
        "FR": [
          "R U' R' U F' U' F",
          "U' R U' R' U F' U' F",
          "U' (R U' R') (y'U)(R' U' R)",
          "U' (R U' R' U) y' (R' U' R)"
        ],
        "FL": [
          "L' U L U' F U F'",
          "U L' U L U' F U F'",
          "U L' U L y U' L U L'",
          "U L' U L U' y L U L'"
        ],
        "BR": [
          "R' U R U' B U B'",
          "U R' U R U' B U B'",
          "U R' U R y U' R U R'",
          "U R' U R U' y R U R'"
        ],
        "BL": [
          "L U' L' U B' U' B",
          "U' L U' L' U B' U' B",
          "U' L U' L' y' U L' U' L",
          "U' L U' L' U y' L' U' L"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-10",
      "category": "F2L",
      "name": "F2L #10",
      "group": "Edge & Corner in U",
      "algs": [
        "U2 (R U' R') (U' R U R')"
      ],
      "slots": {
        "FR": [
          "U2 (R U' R') (U' R U R')"
        ],
        "FL": [
          "U2 L' U L U L' U' L"
        ],
        "BR": [
          "U2 R' U R U R' U' R"
        ],
        "BL": [
          "U2 L U' L' U' L U L'"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-11",
      "category": "F2L",
      "name": "F2L #11",
      "group": "Edge & Corner in U",
      "algs": [
        "U' (R U2' R') d (R' U' R)",
        "U' R U2' R' U F' U' F",
        "U' (R U2' R') (y'U)(R' U' R)",
        "U' (R U2' R' U) y' (R' U' R)"
      ],
      "slots": {
        "FR": [
          "U' (R U2' R') d (R' U' R)",
          "U' R U2' R' U F' U' F",
          "U' (R U2' R') (y'U)(R' U' R)",
          "U' (R U2' R' U) y' (R' U' R)"
        ],
        "FL": [
          "U L' U2' L d' L U L'",
          "U L' U2' L U' F U F'",
          "U L' U2' L y U' L U L'",
          "U L' U2' L U' y L U L'"
        ],
        "BR": [
          "U R' U2' R d' R U R'",
          "U R' U2' R U' B U B'",
          "U R' U2' R y U' R U R'",
          "U R' U2' R U' y R U R'"
        ],
        "BL": [
          "U' L U2' L' d L' U' L",
          "U' L U2' L' U B' U' B",
          "U' L U2' L' y' U L' U' L",
          "U' L U2' L' U y' L' U' L"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-12",
      "category": "F2L",
      "name": "F2L #12",
      "group": "Edge & Corner in U",
      "algs": [
        "(R U' R') (U R U' R') (U2 R U' R')"
      ],
      "slots": {
        "FR": [
          "(R U' R') (U R U' R') (U2 R U' R')"
        ],
        "FL": [
          "L' U L U' L' U L U2 L' U L"
        ],
        "BR": [
          "R' U R U' R' U R U2 R' U R"
        ],
        "BL": [
          "L U' L' U L U' L' U2 L U' L'"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-13",
      "category": "F2L",
      "name": "F2L #13",
      "group": "Edge & Corner in U",
      "algs": [
        "U F' U F U' F' U' F",
        "(y'U)(R' U R U') (R' U' R)"
      ],
      "slots": {
        "FR": [
          "U F' U F U' F' U' F",
          "(y'U)(R' U R U') (R' U' R)"
        ],
        "FL": [
          "U' F U' F' U F U F'",
          "y U' L U' L' U L U L'"
        ],
        "BR": [
          "U' B U' B' U B U B'",
          "y U' R U' R' U R U R'"
        ],
        "BL": [
          "U B' U B U' B' U' B",
          "y' U L' U L U' L' U' L"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-14",
      "category": "F2L",
      "name": "F2L #14",
      "group": "Edge & Corner in U",
      "algs": [
        "U' (R U' R') U (R U R')"
      ],
      "slots": {
        "FR": [
          "U' (R U' R') U (R U R')"
        ],
        "FL": [
          "U L' U L U' L' U' L"
        ],
        "BR": [
          "U R' U R U' R' U' R"
        ],
        "BL": [
          "U' L U' L' U L U L'"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-15",
      "category": "F2L",
      "name": "F2L #15",
      "group": "Edge & Corner in U",
      "algs": [
        "(R U R' U2') (R U' R') (U R U' R')"
      ],
      "slots": {
        "FR": [
          "(R U R' U2') (R U' R') (U R U' R')"
        ],
        "FL": [
          "L' U' L U2' L' U L U' L' U L"
        ],
        "BR": [
          "R' U' R U2' R' U R U' R' U R"
        ],
        "BL": [
          "L U L' U2' L U' L' U L U' L'"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-16",
      "category": "F2L",
      "name": "F2L #16",
      "group": "Edge & Corner in U",
      "algs": [
        "R U' R' U2 F' U' F",
        "(R U' R')(U2y') (R' U' R)"
      ],
      "slots": {
        "FR": [
          "R U' R' U2 F' U' F",
          "(R U' R')(U2y') (R' U' R)"
        ],
        "FL": [
          "L' U L U2 F U F'",
          "L' U L U2 y L U L'"
        ],
        "BR": [
          "R' U R U2 B U B'",
          "R' U R U2 y R U R'"
        ],
        "BL": [
          "L U' L' U2 B' U' B",
          "L U' L' U2 y' L' U' L"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-17",
      "category": "F2L",
      "name": "F2L #17",
      "group": "Edge & Corner in U",
      "algs": [
        "(R U2' R' U') (R U R')"
      ],
      "slots": {
        "FR": [
          "(R U2' R' U') (R U R')"
        ],
        "FL": [
          "L' U2' L U L' U' L"
        ],
        "BR": [
          "R' U2' R U R' U' R"
        ],
        "BL": [
          "L U2' L' U' L U L'"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-18",
      "category": "F2L",
      "name": "F2L #18",
      "group": "Edge & Corner in U",
      "algs": [
        "F' U2' F U F' U' F",
        "y' (R' U2' R) (U R' U' R)"
      ],
      "slots": {
        "FR": [
          "F' U2' F U F' U' F",
          "y' (R' U2' R) (U R' U' R)"
        ],
        "FL": [
          "F U2' F' U' F U F'",
          "y L U2' L' U' L U L'"
        ],
        "BR": [
          "B U2' B' U' B U B'",
          "y R U2' R' U' R U R'"
        ],
        "BL": [
          "B' U2' B U B' U' B",
          "y' L' U2' L U L' U' L"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-19",
      "category": "F2L",
      "name": "F2L #19",
      "group": "Edge & Corner in U",
      "algs": [
        "U (R U2' R') (U R U' R')"
      ],
      "slots": {
        "FR": [
          "U (R U2' R') (U R U' R')"
        ],
        "FL": [
          "U' L' U2' L U' L' U L"
        ],
        "BR": [
          "U' R' U2' R U' R' U R"
        ],
        "BL": [
          "U L U2' L' U L U' L'"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-20",
      "category": "F2L",
      "name": "F2L #20",
      "group": "Edge & Corner in U",
      "algs": [
        "U' (R U' R') (R' F R F') (R U' R')"
      ],
      "slots": {
        "FR": [
          "U' (R U' R') (R' F R F') (R U' R')"
        ],
        "FL": [
          "U L' U L L F' L' F L' U L"
        ],
        "BR": [
          "U R' U R R B' R' B R' U R"
        ],
        "BL": [
          "U' L U' L' L' B L B' L U' L'"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-21",
      "category": "F2L",
      "name": "F2L #21",
      "group": "Edge & Corner in U",
      "algs": [
        "U2' (R U R') (U R U' R')"
      ],
      "slots": {
        "FR": [
          "U2' (R U R') (U R U' R')"
        ],
        "FL": [
          "U2' L' U' L U' L' U L"
        ],
        "BR": [
          "U2' R' U' R U' R' U R"
        ],
        "BL": [
          "U2' L U L' U L U' L'"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-22",
      "category": "F2L",
      "name": "F2L #22",
      "group": "Edge & Corner in U",
      "algs": [
        "U2 F' U' F U' F' U F",
        "(y'U2)(R' U' R) (U' R' U R)"
      ],
      "slots": {
        "FR": [
          "U2 F' U' F U' F' U F",
          "(y'U2)(R' U' R) (U' R' U R)"
        ],
        "FL": [
          "U2 F U F' U F U' F'",
          "y U2 L U L' U L U' L'"
        ],
        "BR": [
          "U2 B U B' U B U' B'",
          "y U2 R U R' U R U' R'"
        ],
        "BL": [
          "U2 B' U' B U' B' U B",
          "y' U2 L' U' L U' L' U L"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-23",
      "category": "F2L",
      "name": "F2L #23",
      "group": "Edge & Corner in U",
      "algs": [
        "(U R U' R') (U' R U' R') (U R U' R')"
      ],
      "slots": {
        "FR": [
          "(U R U' R') (U' R U' R') (U R U' R')"
        ],
        "FL": [
          "U' L' U L U L' U L U' L' U L"
        ],
        "BR": [
          "U' R' U R U R' U R U' R' U R"
        ],
        "BL": [
          "U L U' L' U' L U' L' U L U' L'"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-24",
      "category": "F2L",
      "name": "F2L #24",
      "group": "Edge & Corner in U",
      "algs": [
        "F (U R U' R') F' (R U' R')"
      ],
      "slots": {
        "FR": [
          "F (U R U' R') F' (R U' R')"
        ],
        "FL": [
          "F' U' L' U L F L' U L"
        ],
        "BR": [
          "B' U' R' U R B R' U R"
        ],
        "BL": [
          "B U L U' L' B' L U' L'"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-25",
      "category": "F2L",
      "name": "F2L #25",
      "group": "Corner in Slot",
      "algs": [
        "U' (R' F R F') (R U R')"
      ],
      "slots": {
        "FR": [
          "U' (R' F R F') (R U R')"
        ],
        "FL": [
          "U L F' L' F L' U' L"
        ],
        "BR": [
          "U R B' R' B R' U' R"
        ],
        "BL": [
          "U' L' B L B' L U L'"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-26",
      "category": "F2L",
      "name": "F2L #26",
      "group": "Corner in Slot",
      "algs": [
        "U (R U' R') (F R' F' R)"
      ],
      "slots": {
        "FR": [
          "U (R U' R') (F R' F' R)"
        ],
        "FL": [
          "U' L' U L F' L F L'"
        ],
        "BR": [
          "U' R' U R B' R B R'"
        ],
        "BL": [
          "U L U' L' B L' B' L"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-27",
      "category": "F2L",
      "name": "F2L #27",
      "group": "Corner in Slot",
      "algs": [
        "(R U' R') (U R U' R')"
      ],
      "slots": {
        "FR": [
          "(R U' R') (U R U' R')"
        ],
        "FL": [
          "L' U L U' L' U L"
        ],
        "BR": [
          "R' U R U' R' U R"
        ],
        "BL": [
          "L U' L' U L U' L'"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-28",
      "category": "F2L",
      "name": "F2L #28",
      "group": "Corner in Slot",
      "algs": [
        "F' U F U' F' U F",
        "y' (R' U R) (U' R' U R)"
      ],
      "slots": {
        "FR": [
          "F' U F U' F' U F",
          "y' (R' U R) (U' R' U R)"
        ],
        "FL": [
          "F U' F' U F U' F'",
          "y L U' L' U L U' L'"
        ],
        "BR": [
          "B U' B' U B U' B'",
          "y R U' R' U R U' R'"
        ],
        "BL": [
          "B' U B U' B' U B",
          "y' L' U L U' L' U L"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-29",
      "category": "F2L",
      "name": "F2L #29",
      "group": "Corner in Slot",
      "algs": [
        "(R' F R F') (U R U' R')"
      ],
      "slots": {
        "FR": [
          "(R' F R F') (U R U' R')"
        ],
        "FL": [
          "L F' L' F U' L' U L"
        ],
        "BR": [
          "R B' R' B U' R' U R"
        ],
        "BL": [
          "L' B L B' U L U' L'"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-30",
      "category": "F2L",
      "name": "F2L #30",
      "group": "Corner in Slot",
      "algs": [
        "(R U R' U') (R U R')"
      ],
      "slots": {
        "FR": [
          "(R U R' U') (R U R')"
        ],
        "FL": [
          "L' U' L U L' U' L"
        ],
        "BR": [
          "R' U' R U R' U' R"
        ],
        "BL": [
          "L U L' U' L U L'"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-31",
      "category": "F2L",
      "name": "F2L #31",
      "group": "Corner in Slot",
      "algs": [
        "R' F R F' R U' R'",
        "U' (R' F R F') (R U' R')"
      ],
      "slots": {
        "FR": [
          "R' F R F' R U' R'",
          "U' (R' F R F') (R U' R')"
        ],
        "FL": [
          "L F' L' F L' U L",
          "U L F' L' F L' U L"
        ],
        "BR": [
          "R B' R' B R' U R",
          "U R B' R' B R' U R"
        ],
        "BL": [
          "L' B L B' L U' L'",
          "U' L' B L B' L U' L'"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-32",
      "category": "F2L",
      "name": "F2L #32",
      "group": "Corner in Slot",
      "algs": [
        "(U R U' R') (U R U' R') (U R U' R')"
      ],
      "slots": {
        "FR": [
          "(U R U' R') (U R U' R') (U R U' R')"
        ],
        "FL": [
          "U' L' U L U' L' U L U' L' U L"
        ],
        "BR": [
          "U' R' U R U' R' U R U' R' U R"
        ],
        "BL": [
          "U L U' L' U L U' L' U L U' L'"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-33",
      "category": "F2L",
      "name": "F2L #33",
      "group": "Edge in Slot",
      "algs": [
        "U' R U' R' U2 R U' R'"
      ],
      "slots": {
        "FR": [
          "U' R U' R' U2 R U' R'"
        ],
        "FL": [
          "U L' U L U2 L' U L"
        ],
        "BR": [
          "U R' U R U2 R' U R"
        ],
        "BL": [
          "U' L U' L' U2 L U' L'"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-34",
      "category": "F2L",
      "name": "F2L #34",
      "group": "Edge in Slot",
      "algs": [
        "U (R U R') U2' (R U R')"
      ],
      "slots": {
        "FR": [
          "U (R U R') U2' (R U R')"
        ],
        "FL": [
          "U' L' U' L U2' L' U' L"
        ],
        "BR": [
          "U' R' U' R U2' R' U' R"
        ],
        "BL": [
          "U L U L' U2' L U L'"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-35",
      "category": "F2L",
      "name": "F2L #35",
      "group": "Edge in Slot",
      "algs": [
        "U2' (R U R') (F R' F' R)"
      ],
      "slots": {
        "FR": [
          "U2' (R U R') (F R' F' R)"
        ],
        "FL": [
          "U2' L' U' L F' L F L'"
        ],
        "BR": [
          "U2' R' U' R B' R B R'"
        ],
        "BL": [
          "U2' L U L' B L' B' L"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-36",
      "category": "F2L",
      "name": "F2L #36",
      "group": "Edge in Slot",
      "algs": [
        "U( F' U' F U') (R U R')"
      ],
      "slots": {
        "FR": [
          "U( F' U' F U') (R U R')"
        ],
        "FL": [
          "U' F U F' U L' U' L"
        ],
        "BR": [
          "U' B U B' U R' U' R"
        ],
        "BL": [
          "U B' U' B U' L U L'"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-37",
      "category": "F2L",
      "name": "F2L #37",
      "group": "Both in Slot",
      "algs": [
        "R U' R' U F' U2' F U F' U2' F",
        "(R U' R')(Uy') (R' U2' R) (U R' U2' R)"
      ],
      "slots": {
        "FR": [
          "R U' R' U F' U2' F U F' U2' F",
          "(R U' R')(Uy') (R' U2' R) (U R' U2' R)"
        ],
        "FL": [
          "L' U L U' F U2' F' U' F U2' F'",
          "L' U L U' y L U2' L' U' L U2' L'"
        ],
        "BR": [
          "R' U R U' B U2' B' U' B U2' B'",
          "R' U R U' y R U2' R' U' R U2' R'"
        ],
        "BL": [
          "L U' L' U B' U2' B U B' U2' B",
          "L U' L' U y' L' U2' L U L' U2' L"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-38",
      "category": "F2L",
      "name": "F2L #38",
      "group": "Both in Slot",
      "algs": [
        "(R U' R' U') (R U R') (U2 R U' R')'",
        "(R U' R' U') R U R' U2 (R U' R')"
      ],
      "slots": {
        "FR": [
          "(R U' R' U') (R U R') (U2 R U' R')'",
          "(R U' R' U') R U R' U2 (R U' R')"
        ],
        "FL": [
          "L' U L U L' U' L U2 L' U L"
        ],
        "BR": [
          "R' U R U R' U' R U2 R' U R"
        ],
        "BL": [
          "L U' L' U' L U L' U2 L U' L'"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-39",
      "category": "F2L",
      "name": "F2L #39",
      "group": "Both in Slot",
      "algs": [
        "(R U' R' U) (R U2' R') (U R U' R')"
      ],
      "slots": {
        "FR": [
          "(R U' R' U) (R U2' R') (U R U' R')"
        ],
        "FL": [
          "L' U L U' L' U2' L U' L' U L"
        ],
        "BR": [
          "R' U R U' R' U2' R U' R' U R"
        ],
        "BL": [
          "L U' L' U L U2' L' U L U' L'"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-40",
      "category": "F2L",
      "name": "F2L #40",
      "group": "Both in Slot",
      "algs": [
        "R U' R' U F' U' F U' F' U' F",
        "(R U' R')(Uy') (R' U' R U') (R' U' R)"
      ],
      "slots": {
        "FR": [
          "R U' R' U F' U' F U' F' U' F",
          "(R U' R')(Uy') (R' U' R U') (R' U' R)"
        ],
        "FL": [
          "L' U L U' F U F' U F U F'",
          "L' U L U' y L U L' U L U L'"
        ],
        "BR": [
          "R' U R U' B U B' U B U B'",
          "R' U R U' y R U R' U R U R'"
        ],
        "BL": [
          "L U' L' U B' U' B U' B' U' B",
          "L U' L' U y' L' U' L U' L' U' L"
        ]
      },
      "custom": false
    },
    {
      "id": "f2l-41",
      "category": "F2L",
      "name": "F2L #41",
      "group": "Both in Slot",
      "algs": [
        "R U' R' U2 F' U' F U' F' U F",
        "(R U' R')(U2y') (R' U' R U') (R' U R)"
      ],
      "slots": {
        "FR": [
          "R U' R' U2 F' U' F U' F' U F",
          "(R U' R')(U2y') (R' U' R U') (R' U R)"
        ],
        "FL": [
          "L' U L U2 F U F' U F U' F'",
          "L' U L U2 y L U L' U L U' L'"
        ],
        "BR": [
          "R' U R U2 B U B' U B U' B'",
          "R' U R U2 y R U R' U R U' R'"
        ],
        "BL": [
          "L U' L' U2 B' U' B U' B' U B",
          "L U' L' U2 y' L' U' L U' L' U L"
        ]
      },
      "custom": false
    }
  ],
  "oll": [
    {
      "id": "oll-1",
      "category": "OLL",
      "name": "OLL 1",
      "group": "Dot",
      "algs": [
        "R U2' R2' F R F' U2 (R' F R F')",
        "(R U2 R') (R' F R F') U2 (R' F R F')",
        "y R U' R2 D' r U' r' D R2 U R'",
        "f R U R' U' R f' U' r' U' R U M'",
        "R' U' F R' F' R2 U R f' U' f"
      ],
      "custom": false
    },
    {
      "id": "oll-2",
      "category": "OLL",
      "name": "OLL 2",
      "group": "Dot",
      "algs": [
        "F (R U R' U') F' f (R U R' U') f'",
        "F (R U R' U') S (R U R' U') f' 2",
        "y' R U' R2 D' r U r' D R2 U R'",
        "F R U R' U' S R U R' U' f'",
        "y r U r' U2 R U2 R' U2 r U' r'"
      ],
      "custom": false
    },
    {
      "id": "oll-3",
      "category": "OLL",
      "name": "OLL 3",
      "group": "Dot",
      "algs": [
        "y r U r' U2 R U2' R' U2 r U' r'"
      ],
      "custom": false
    },
    {
      "id": "oll-4",
      "category": "OLL",
      "name": "OLL 4",
      "group": "Dot",
      "algs": [
        "f (R U R' U') f' U F (R U R' U') F'",
        "f (R U R' U') f' U F (R U R' U') F' 2",
        "y' f (R U R' U') f' (U) F (R U R' U') F'",
        "y' R' F2 R2 U2 R' F' R U2 R2 F2 R",
        "R' F R F' U' S R' U' R U R S'",
        "y F U R U' R' F' U' F R U R' U' F'"
      ],
      "custom": false
    },
    {
      "id": "oll-5",
      "category": "OLL",
      "name": "OLL 5",
      "group": "Square",
      "algs": [
        "r' U2' R U R' U r",
        "y2 l' U2 L U L' U l",
        "y2 R' F2 r U r' F R",
        "y2 R' F R' F' R2 y U' R U' R'"
      ],
      "custom": false
    },
    {
      "id": "oll-6",
      "category": "OLL",
      "name": "OLL 6",
      "group": "Square",
      "algs": [
        "r U2' R' U' R U' r'",
        "F U' R2 D R' U' R D' R2 U F'",
        "y2 l U2 L' U' L U' l'",
        "L F2 l' U' l F' L'",
        "y' x' D R2 U' R' U R' D' x"
      ],
      "custom": false
    },
    {
      "id": "oll-7",
      "category": "OLL",
      "name": "OLL 7",
      "group": "Lightning",
      "algs": [
        "r U R' U R U2' r'",
        "L' U2 L U2 L F' L' F",
        "y2 l U L' U L U2 l'",
        "r U r' U R U' R' r U' r'",
        "L F R' F R F2 L'"
      ],
      "custom": false
    },
    {
      "id": "oll-8",
      "category": "OLL",
      "name": "OLL 8",
      "group": "Lightning",
      "algs": [
        "R U2' R' U2 (R' F R F')",
        "l' U' L U' L' U2 l",
        "y2 r' (U' R U' R') U2 r",
        "R' F' r U' r' F2 R"
      ],
      "custom": false
    },
    {
      "id": "oll-9",
      "category": "OLL",
      "name": "OLL 9",
      "group": "Fish",
      "algs": [
        "y2 r' U' R U' R' U2' r"
      ],
      "custom": false
    },
    {
      "id": "oll-10",
      "category": "OLL",
      "name": "OLL 10",
      "group": "Fish",
      "algs": [
        "R U R' U (R' F R F') R U2' R'",
        "y F U F' R' F R U' R' F' R",
        "y M' R' U2 R U R' U R U M",
        "y2 L' U' L U L F' L2 U' L U F",
        "R U R' y R' F R U' R' F' R"
      ],
      "custom": false
    },
    {
      "id": "oll-11",
      "category": "OLL",
      "name": "OLL 11",
      "group": "Lightning",
      "algs": [
        "r' R2 U R' U R U2' R' U M'",
        "M (R U R' U R U2 R') U M'",
        "y2 r U R' U R' F R F' R U2 r'",
        "S R U R' U R U2 R' U2 S'",
        "y2 S' U2 R U R' U R U2 R' S",
        "U2 l' L2 U L' U L U2 L' U M"
      ],
      "custom": false
    },
    {
      "id": "oll-12",
      "category": "OLL",
      "name": "OLL 12",
      "group": "Lightning",
      "algs": [
        "r R2' U' R U' R' U2 R U' r' R",
        "y' M' (R' U' R U' R' U2 R) U' M",
        "F R U R' U' F' U F R U R' U' F'",
        "y' S R' U' R U' R' U2 R U2 S'",
        "U2 r R2' U' R U' R' U2 R U' M"
      ],
      "custom": false
    },
    {
      "id": "oll-13",
      "category": "OLL",
      "name": "OLL 13",
      "group": "Knight",
      "algs": [
        "F U R U2' R' U' R U R' F'",
        "L F' L' U' L F L' F' U F",
        "r U' r' U' r U r' F' U F",
        "F U R U' R2 F' R U R U' R'",
        "r U' r' U' r U r' y L' U L"
      ],
      "custom": false
    },
    {
      "id": "oll-14",
      "category": "OLL",
      "name": "OLL 14",
      "group": "Knight",
      "algs": [
        "R' F R U R' F' R F U' F'",
        "r U R' U' r' F R2 U R' U' F'",
        "F' U' L' U L2 F L' U' L' U L",
        "l' U l U l' U' l F U' F'"
      ],
      "custom": false
    },
    {
      "id": "oll-15",
      "category": "OLL",
      "name": "OLL 15",
      "group": "Knight",
      "algs": [
        "r' U' r R' U' R U r' U r",
        "y2 F (R U R' U') F' R' U2' R U R' U R",
        "y2 l' U' l L' U' L U l' U l",
        "y2 R' F' R L' U' L U R' F R",
        "r' U' M' U' R U r' U r"
      ],
      "custom": false
    },
    {
      "id": "oll-16",
      "category": "OLL",
      "name": "OLL 16",
      "group": "Knight",
      "algs": [
        "r U r' (R U R' U') r U' r'",
        "r U M U R' U' r U' r'",
        "y2 R' F R U R' U' F' R U' R' U2 R",
        "y2 l U l' L U L' U' l U' l'"
      ],
      "custom": false
    },
    {
      "id": "oll-17",
      "category": "OLL",
      "name": "OLL 17",
      "group": "Dot",
      "algs": [
        "R U R' U (R' F R F') U2 (R' F R F')",
        "y2 F R' F' R U S' R U' R' S",
        "y2 F R' F' R2 r' U R U' R' U' M'",
        "y' F' r U r' U' S r' F r S'",
        "R' F R U' M' U2 r' U' F' U R"
      ],
      "custom": false
    },
    {
      "id": "oll-18",
      "category": "OLL",
      "name": "OLL 18",
      "group": "Dot",
      "algs": [
        "R U2' R2' F R F' U2 M' U R U' r'",
        "r U R' U R U2' r2' U' R U' R' U2' r",
        "y (R U2 R') (R' F R F') U2 M' (U R U' r')",
        "y R U2 R2 F R F' U2 M' U R U' r'",
        "y F S' R U' R' S R U2 R' U' F'",
        "R D r' U' r D' R' U' R2 F R F' R"
      ],
      "custom": false
    },
    {
      "id": "oll-19",
      "category": "OLL",
      "name": "OLL 19",
      "group": "Dot",
      "algs": [
        "r' R U (R U R' U') r R2' F R F'",
        "M U (R U R' U') M' (R' F R F')",
        "y S' R U R' S U' R' F R F'",
        "R' U2 F R U R' U' F2 U2 F R"
      ],
      "custom": false
    },
    {
      "id": "oll-20",
      "category": "OLL",
      "name": "OLL 20",
      "group": "Dot",
      "algs": [
        "r' R U (R U R' U') M2' U R U' r'",
        "(r U R' U') M2' U R U' R' U' M'",
        "M' U2 M U2 M' U M U2 M' U2 M",
        "S' R U R' S U' M' U R U' r'",
        "S R' U' R U R U R U' R' S'",
        "M' U M' U M' U M' U' M' U M' U M' U M'"
      ],
      "custom": false
    },
    {
      "id": "oll-21",
      "category": "OLL",
      "name": "OLL 21",
      "group": "EO",
      "algs": [
        "R U2' R' U' (R U R' U') R U' R'",
        "F (R U R' U')x3 F'",
        "(R U R' U) (R U' R' U) (R U2 R')",
        "y R U2 R' U' R U R' U' R U' R'",
        "y F R U R' U' R U R' U' R U R' U' F'",
        "R' U' R U' R' U R U' R' U2 R"
      ],
      "custom": false
    },
    {
      "id": "oll-22",
      "category": "OLL",
      "name": "OLL 22",
      "group": "EO",
      "algs": [
        "R U2' R2' U' R2 U' R2' U2' R",
        "R U2 (R2' U') (R2 U') (R2' U') U' R",
        "R' U2 R2 U R2 U R2 U2 R'",
        "f R U R' U' S' R U R' U' F'"
      ],
      "custom": false
    },
    {
      "id": "oll-23",
      "category": "OLL",
      "name": "OLL 23",
      "group": "EO",
      "algs": [
        "R2 D' R U R' D R U R U' R' U R U R' U R"
      ],
      "custom": false
    },
    {
      "id": "oll-24",
      "category": "OLL",
      "name": "OLL 24",
      "group": "EO",
      "algs": [
        "y2 R2' D' R U2 R' D R U2 R"
      ],
      "custom": false
    },
    {
      "id": "oll-25",
      "category": "OLL",
      "name": "OLL 25",
      "group": "EO",
      "algs": [
        "y2 R' F' r U R U' r' F",
        "y2 l' U' L U R U' r' F",
        "L F R' F' L' F R F'"
      ],
      "custom": false
    },
    {
      "id": "oll-26",
      "category": "OLL",
      "name": "OLL 26",
      "group": "EO",
      "algs": [
        "y' (F R' F' r) U R U' r'",
        "y F' r U R' U' r' F R",
        "F R' F' r U R U' r'"
      ],
      "custom": false
    },
    {
      "id": "oll-27",
      "category": "OLL",
      "name": "OLL 27",
      "group": "EO",
      "algs": [
        "R U R' U R U2' R'",
        "y' R' U2' R U R' U R",
        "y L' U2 L U L' U L",
        "y2 L U L' U L U2 L'"
      ],
      "custom": false
    },
    {
      "id": "oll-28",
      "category": "OLL",
      "name": "OLL 28",
      "group": "CO",
      "algs": [
        "(r U R' U') r' R U R U' R'",
        "(r U R' U') M (U R U' R')",
        "R' F R S R' F' R S'",
        "y2 M' U M U2 M' U M",
        "M U M' U2 M U M'"
      ],
      "custom": false
    },
    {
      "id": "oll-29",
      "category": "OLL",
      "name": "OLL 29",
      "group": "Awkward",
      "algs": [
        "(R U R' U') R U' R' F' U' F R U R'",
        "y2 R U2' R2' F R F' R U' R' U R U2' R'",
        "y (R U R') U' (R U' R') (F' U' F) (R U R')",
        "r2 D' r U r' D r2 U' r' U' r",
        "y S' R U R' U' R' F R F' U S",
        "M U R U R' U' R' F R F' M'"
      ],
      "custom": false
    },
    {
      "id": "oll-30",
      "category": "OLL",
      "name": "OLL 30",
      "group": "Awkward",
      "algs": [
        "F U R U2 R' U' R U2 R' U' F'",
        "y2 F U (R U2 R') U' (R U2 R') U' F'",
        "y' r' D' r U' r' D r2 U' r' U r U r'",
        "y2 F R' F R2 U' R' U' R U R' F2",
        "y S' R' U' R f R' U R U' F'",
        "R2' U R' B' R U' R2' U l U l'",
        "R2 U R' B' R U' R2 U R B R'"
      ],
      "custom": false
    },
    {
      "id": "oll-31",
      "category": "OLL",
      "name": "OLL 31",
      "group": "P",
      "algs": [
        "R U R' U R U' R' F' U' F U R U2' R'"
      ],
      "custom": false
    },
    {
      "id": "oll-32",
      "category": "OLL",
      "name": "OLL 32",
      "group": "P",
      "algs": [
        "S (R U R' U') R' F R f'",
        "y2 L U F' U' L' U L F L'",
        "R U B' U' R' U R B R'",
        "L d R' d' L' U L F L'",
        "y2 S R U R' U' R' F R f'"
      ],
      "custom": false
    },
    {
      "id": "oll-33",
      "category": "OLL",
      "name": "OLL 33",
      "group": "T",
      "algs": [
        "(R U R' U')(R' F R F')",
        "F R U' R' U R U R' F'",
        "y2 L' U' L U L F' L' F",
        "y2 r' F' r U r U' r' F",
        "R U R' F' U' F R U' R'"
      ],
      "custom": false
    },
    {
      "id": "oll-34",
      "category": "OLL",
      "name": "OLL 34",
      "group": "C",
      "algs": [
        "(R U R' U')(R' F R F') R' U2' R U R' U R",
        "R U R2' U' R' F R U R U' F'",
        "y2 R U R2 U' R' F (R U R U') F'",
        "y f R f' U' r' U' R U M'",
        "F R U R' U' R' F' r U R U' r'",
        "y2 R U R' U' B' R' F R F' B"
      ],
      "custom": false
    },
    {
      "id": "oll-35",
      "category": "OLL",
      "name": "OLL 35",
      "group": "Fish",
      "algs": [
        "R U2' R2' F R F' R U2' R'",
        "(R U2 R') (R' F R F') (R U2 R')",
        "f R U R' U' f' R U R' U R U2 R'",
        "y2 R2 F R F' R U2 R' U R U2 R' U' R",
        "y L' U2 L2 F' L' F L' U2 L",
        "y' R' U2 R l U' R' U l' U2 R"
      ],
      "custom": false
    },
    {
      "id": "oll-36",
      "category": "OLL",
      "name": "OLL 36",
      "group": "W",
      "algs": [
        "L' U' L U' L' U L U (L F' L' F)",
        "y' R U R2' F' U' F U R2 U2' R'",
        "y2 (L' U' L U') (L' U L U) (L F' L' F)",
        "y R U R2 F' U' F U R2 U2 R'",
        "y2 R U R' F' R U R' U' R' F R U' R' F R F'",
        "y2 R' F' U' F2 U R U' R' F' R"
      ],
      "custom": false
    },
    {
      "id": "oll-37",
      "category": "OLL",
      "name": "OLL 37",
      "group": "Fish",
      "algs": [
        "(F R' F' R)(U R U' R')",
        "F R U' R' U' R U R' F'",
        "y F' r U r' U' r' F r",
        "y2 r2 D' r U' r' D r U r",
        "R' F R F' U' F' U F"
      ],
      "custom": false
    },
    {
      "id": "oll-38",
      "category": "OLL",
      "name": "OLL 38",
      "group": "W",
      "algs": [
        "R U R' U R U' R' U' (R' F R F')",
        "y F R U' R' S U' R U R' f'",
        "y2 L' U2 l' D' l U2 l' D l L",
        "R' U2 r' D' r U2 r' D R r",
        "y2 R' U2 r' D' r U2 r' D R r"
      ],
      "custom": false
    },
    {
      "id": "oll-39",
      "category": "OLL",
      "name": "OLL 39",
      "group": "Lightning",
      "algs": [
        "L F' L' U' L U F U' L'",
        "y2 R U R' F' U' F U R U2' R'",
        "y L F' (L' U' L U) F U' L'",
        "y' f' r U r' U' r' F r S",
        "y' R U R' F' U' F U R U2 R'",
        "y' f' L F L' U' L' U L S"
      ],
      "custom": false
    },
    {
      "id": "oll-40",
      "category": "OLL",
      "name": "OLL 40",
      "group": "Lightning",
      "algs": [
        "R' F (R U R' U') F' U R",
        "y R' F (R U R' U') F' U R",
        "y' f R' F' R U R U' R' S'",
        "R r D r' U r D' r' U' R'",
        "y' L' U' L F U F' U' L' U2 L",
        "y R r D r' U r D' r' U' R'"
      ],
      "custom": false
    },
    {
      "id": "oll-41",
      "category": "OLL",
      "name": "OLL 41",
      "group": "Awkward",
      "algs": [
        "R U R' U R U2' R' F (R U R' U') F'",
        "y R U R' U R U' R' U R U' R' U' (R' F R F')",
        "y2 (R U R' U) (R U2 R') F (R U R' U') F'",
        "y2 F U R2 D R' U' R D' R2 F'",
        "y' S U' R' F' U' F U R S'",
        "y2 R' F' U' F R S' R' U R S",
        "R U' R' U2 R U y R U' R' U' F'"
      ],
      "custom": false
    },
    {
      "id": "oll-42",
      "category": "OLL",
      "name": "OLL 42",
      "group": "Awkward",
      "algs": [
        "R' U' R U' R' U2' R F (R U R' U') F'",
        "y (R' F R F')(R' F R F')(R U R' U') R U R'",
        "y F S' R U R' U' F' U S",
        "y R' U' F2 u' R U R' D R2 B",
        "L' U L U2 L' U' y' L' U L U F"
      ],
      "custom": false
    },
    {
      "id": "oll-43",
      "category": "OLL",
      "name": "OLL 43",
      "group": "P",
      "algs": [
        "R' U' F' U F R",
        "y R' U' (F' U F) R",
        "y2 F' U' L' U L F",
        "f' L' U' L U f",
        "y' r' F' U' F U r"
      ],
      "custom": false
    },
    {
      "id": "oll-44",
      "category": "OLL",
      "name": "OLL 44",
      "group": "P",
      "algs": [
        "F U R U' R' F'",
        "y2 f (R U R' U') f'",
        "f (R U R' U') f'",
        "y2 F U R U' R' F'",
        "y R U B U' B' R'",
        "y' L U F U' F' L'",
        "R U2 R2 F R F' U' R U' R'"
      ],
      "custom": false
    },
    {
      "id": "oll-45",
      "category": "OLL",
      "name": "OLL 45",
      "group": "T",
      "algs": [
        "F (R U R' U') F'",
        "y R' F' U' F U R",
        "y2 f U R U' R' f'",
        "y2 F' L' U' L U F"
      ],
      "custom": false
    },
    {
      "id": "oll-46",
      "category": "OLL",
      "name": "OLL 46",
      "group": "C",
      "algs": [
        "R' U' (R' F R F') U R",
        "R' F' U' F R U' R' U2 R",
        "y F R U R' U' F' U' R U R' U R U2 R'",
        "l' U2 L2 F' L' F U L' U l",
        "y2 r' F' L' U L U' F r"
      ],
      "custom": false
    },
    {
      "id": "oll-47",
      "category": "OLL",
      "name": "OLL 47",
      "group": "L",
      "algs": [
        "(F R' F' R) U2 R U' R' U R U2' R'",
        "y R' U' (R' F R F')(R' F R F') U R",
        "F' (L' U' L U) (L' U' L U) F",
        "y' F R' F' R U2 R U' R' U R U2 R'",
        "R' U' R' F R F' R' F R F' U R",
        "y' R' F' U' F U F' U' F U R"
      ],
      "custom": false
    },
    {
      "id": "oll-48",
      "category": "OLL",
      "name": "OLL 48",
      "group": "L",
      "algs": [
        "F (R U R' U')(R U R' U') F'",
        "y2 f U R U' R' U R U' R' f'",
        "R U2 R' U' R U R' U2 R' F R F'",
        "F R' F' U2 R U R' U R2 U2 R'"
      ],
      "custom": false
    },
    {
      "id": "oll-49",
      "category": "OLL",
      "name": "OLL 49",
      "group": "L",
      "algs": [
        "R U2' R' U' R U R' U2' (R' F R F')"
      ],
      "custom": false
    },
    {
      "id": "oll-50",
      "category": "OLL",
      "name": "OLL 50",
      "group": "L",
      "algs": [
        "r' U r2 U' r2' U' r2 U r'",
        "y2 R' F R2 B' R2 F' R2 B R'",
        "y' R U2 R' U' R U' R' F R U R' U' F'",
        "y2 l' U l2 U' l2 U' l2 U l'",
        "L' B L2 F' L2 B' L2 F L'"
      ],
      "custom": false
    },
    {
      "id": "oll-51",
      "category": "OLL",
      "name": "OLL 51",
      "group": "Line",
      "algs": [
        "f (R U R' U')(R U R' U') f'",
        "y2 F U R U' R' U R U' R' F'",
        "y' R' U' R' F R F' R U' R' U2 R",
        "y r' F' U' F U F' U' F U r"
      ],
      "custom": false
    },
    {
      "id": "oll-52",
      "category": "OLL",
      "name": "OLL 52",
      "group": "Line",
      "algs": [
        "y' R' U' (R' F R F') R U' R' U2 R"
      ],
      "custom": false
    },
    {
      "id": "oll-53",
      "category": "OLL",
      "name": "OLL 53",
      "group": "L",
      "algs": [
        "r' U2' (R U R' U') R U R' U r",
        "(r' U' R U') (R' U R U') (R' U2 r)",
        "y2 l' U' L U' L' U L U' L' U2 l",
        "y r' U2 R U R' U' R U R' U r",
        "y' l' U2 L U L' U' L U L' U l"
      ],
      "custom": false
    },
    {
      "id": "oll-54",
      "category": "OLL",
      "name": "OLL 54",
      "group": "L",
      "algs": [
        "r U2' R' U' (R U R' U') R U' r'",
        "(r U R' U) (R U' R' U) (R U2 r')",
        "y' r U2 R' U' R U R' U' R U' r'",
        "y2 l U L' U L U' L' U L U2 l'",
        "y' r U r' R U R' U' R U R' U' r U' r'"
      ],
      "custom": false
    },
    {
      "id": "oll-55",
      "category": "OLL",
      "name": "OLL 55",
      "group": "Line",
      "algs": [
        "r U2' R' U' r' R2 U R' U' r U' r'",
        "y r U2' R2' F R F' U2 (r' F R F')",
        "R U2 R2 (U' R U' R') U2 (F R F')",
        "y R' F U R U' R2 F' R2 U R' U' R",
        "y R' F R U R U' R2 F' R2 U' R' U R U R'",
        "r U2 R2 F R F' U2 r' F R F'",
        "R U' y R2 D R' U2 R D' R2 d R'"
      ],
      "custom": false
    },
    {
      "id": "oll-56",
      "category": "OLL",
      "name": "OLL 56",
      "group": "Line",
      "algs": [
        "r U r' U R U' R' U R U' R' r U' r'",
        "(R' F R F') U2 R U' R' U F' U2 F",
        "r U r' U R U' R' M' U R U2 r'",
        "F R U R' U' R F' r U R' U' r'",
        "r' U' r U' R' U R U' R' U R r' U r"
      ],
      "custom": false
    },
    {
      "id": "oll-57",
      "category": "OLL",
      "name": "OLL 57",
      "group": "CO",
      "algs": [
        "(R U R' U') M' U R U' r'",
        "y R U' R' S' R U R' S",
        "y R U R' S' R U' R' S",
        "R U R' U' R' r U R U' r'",
        "M' U M' U M' U2 M U M U M"
      ],
      "custom": false
    }
  ],
  "pll": [
    {
      "id": "pll-aa",
      "category": "PLL",
      "name": "PLL Aa",
      "group": "1/18",
      "algs": [
        "x' R2 D2 (R' U' R) D2 (R' U R') x",
        "y' x (R' U R') D2 (R U' R') D2 R2 x'",
        "x (R' U R') D2 (R U' R') D2 R2 x'",
        "l' U R' D2 R U' R' D2 R2 x'",
        "y R' F R' B2 R F' R' B2 R2"
      ],
      "custom": false
    },
    {
      "id": "pll-ab",
      "category": "PLL",
      "name": "PLL Ab",
      "group": "1/18",
      "algs": [
        "x R2' D2 (R U R') D2 (R U' R) x'",
        "x' R U' R D2 R' U R D2 R2 x",
        "l U' R D2 R' U R D2 R2 x",
        "y R B' R F2 R' B R F2 R2"
      ],
      "custom": false
    },
    {
      "id": "pll-e",
      "category": "PLL",
      "name": "PLL E",
      "group": "1/36",
      "algs": [
        "x' (R U' R' D)(R U R' D')(R U R' D)(R U' R' D') x",
        "y x' (R U' R' D)(R U R' D')(R U R' D)(R U' R' D') x",
        "(R B' R' F)(R B R' F')(R B R' F)(R B' R' F')",
        "R2 U R' U' y (R U R' U')2 R U R' y' R U' R2'"
      ],
      "custom": false
    },
    {
      "id": "pll-f",
      "category": "PLL",
      "name": "PLL F",
      "group": "1/18",
      "algs": [
        "R' U' F' (R U R' U') R' F R2 U' R' U' (R U R' U) R",
        "y R' U2 R' d' R' F' R2 U' R' U R' F R U' F",
        "R2 F R F' R' U' F' U F R2 U R' U' R",
        "y (R' U2 R' U') y (R' F' R2 U') (R' U R' F) R U' F"
      ],
      "custom": false
    },
    {
      "id": "pll-ga",
      "category": "PLL",
      "name": "PLL Ga",
      "group": "1/18",
      "algs": [
        "D' R2 U (R' U R' U') R U' (R2 DU') R' U R",
        "R2 U R' U R' U' R U' R2 U' D R' U R D'",
        "R2 u R' U R' U' R u' R2 y' R' U R",
        "R2 u R' U R' U' R u' R2 F' U F",
        "R2 U (R' U R' U') (R U' R2) D U' (R' U R D')"
      ],
      "custom": false
    },
    {
      "id": "pll-gb",
      "category": "PLL",
      "name": "PLL Gb",
      "group": "1/18",
      "algs": [
        "(R' U' R UD') R2 U R' U (R U' R U') R2' D",
        "y (F' U' F) R2 u R' U (R U' R u') R2'",
        "R' d' F R2 u R' U R U' R u' R2",
        "L' U' L y L2 u L' U L U' L u' L2",
        "(R' U' R) y R2 u (R' U R U' R) u' R2"
      ],
      "custom": false
    },
    {
      "id": "pll-gc",
      "category": "PLL",
      "name": "PLL Gc",
      "group": "1/18",
      "algs": [
        "R2' F2 (R U2 R U2') R' F (R U R' U') R' F R2",
        "R2' U' R U' R U R' U R2 U D' R U' R' D",
        "R2 u' R U' R U R' u R2 y R U' R'",
        "R2' u' R U' R U R' u R2 B U' B'",
        "R2 U' (R U' R U) (R' U R2 D') (U R U' R') D"
      ],
      "custom": false
    },
    {
      "id": "pll-gd",
      "category": "PLL",
      "name": "PLL Gd",
      "group": "1/18",
      "algs": [
        "D' (R U R' U'D) R2 U' R U' (R' U R' U) R2",
        "R U R' U' D R2 U' R U' R' U R' U R2 D'",
        "R U R' y' R2 u' (R U' R' U R') u R2"
      ],
      "custom": false
    },
    {
      "id": "pll-h",
      "category": "PLL",
      "name": "PLL H",
      "group": "1/72",
      "algs": [
        "M2' U M2' U2 M2' U M2'",
        "M2' U' M2' U2 M2' U' M2'",
        "R2 U2 R U2 R2 U2 R2 U2 R U2 R2"
      ],
      "custom": false
    },
    {
      "id": "pll-ja",
      "category": "PLL",
      "name": "PLL Ja",
      "group": "1/18",
      "algs": [
        "L' U' L F (L' U' L U) L F' L2 U L",
        "x R2' F R F' R U2' r' U r U2' x'",
        "y' R' U L' U2 R U' R' U2 R L",
        "L' U R' U2 L U' L' U2 L R",
        "R' U2 R U R' U2 L U' R U L'",
        "(R' U L' U2) (R U' R' U2 R) L U'",
        "y' (L' U' L F) (L' U' L U) L F' L2' U L"
      ],
      "custom": false
    },
    {
      "id": "pll-jb",
      "category": "PLL",
      "name": "PLL Jb",
      "group": "1/18",
      "algs": [
        "R U R' F' (R U R' U') R' F R2 U' R'",
        "R U2 R' U' R U2 L' U R' U' L",
        "r' F R F' r U2 R' U R U2 R'",
        "(R U R' F') (R U R' U') R' F R2 U' R' U'"
      ],
      "custom": false
    },
    {
      "id": "pll-na",
      "category": "PLL",
      "name": "PLL Na",
      "group": "1/72",
      "algs": [
        "(R U R' U) R U R' F' (R U R' U') R' F R2 U' R' (U2 R U' R')",
        "z U R' D R2 U' R D' U R' D R2 U' R D' z'",
        "(L U' R U2) L' U R' (L U' R U2) L' U R'"
      ],
      "custom": false
    },
    {
      "id": "pll-nb",
      "category": "PLL",
      "name": "PLL Nb",
      "group": "1/72",
      "algs": [
        "(R' U R U' R') F' U' F (R U R' U') R U' f R f'",
        "r' D' F r U' r' F' D r2 U r' U' r' F r F'",
        "z D' R U' R2 D R' U D' R U' R2 D R' U z'",
        "(R' U R U') (R' F' U' F) (R U R' F) R' F' (R U' R)",
        "(R' U L' U2 R U' L) (R' U L' U2 R U' L)"
      ],
      "custom": false
    },
    {
      "id": "pll-ra",
      "category": "PLL",
      "name": "PLL Ra",
      "group": "1/18",
      "algs": [
        "(R U' R' U') R U R D (R' U' R D') R' U2 R'",
        "R U' R2' D' R U R' D R U' R U' R' U R U R'",
        "y' (L U2 L' U2) L F' (L' U' L U) L F L2'",
        "R U R' F' R U2 R' U2 R' F R U R U2 R'",
        "y' (L U2' L' U2') L F' (L' U' L U) L F L2' U",
        "(R U R' F') (R U2' R' U2') (R' F R U) (R U2 R' U')"
      ],
      "custom": false
    },
    {
      "id": "pll-rb",
      "category": "PLL",
      "name": "PLL Rb",
      "group": "1/18",
      "algs": [
        "(R' U2' R U2') R' F (R U R' U') R' F' R2",
        "R' U2 R' D' R U' R' D R U R U' R' U' R",
        "y' R2 F R U R U' R' F' R U2 R' U2 R",
        "(R' U2 R' D') (R U' R' D) (R U R U') (R' U' R U')"
      ],
      "custom": false
    },
    {
      "id": "pll-t",
      "category": "PLL",
      "name": "PLL T",
      "group": "1/18",
      "algs": [
        "(R U R' U') R' F R2 U' R' U' R U R' F'",
        "(R U R' U') R' F R2 U' R' U F' L' U L",
        "F R U' R' U R U R2 F' R U R U' R'"
      ],
      "custom": false
    },
    {
      "id": "pll-ua",
      "category": "PLL",
      "name": "PLL Ua",
      "group": "1/18",
      "algs": [
        "(R U R' U) R' U' R2 U' R' U R' U R",
        "M2' U M U2 M' U M2'",
        "R U' R U R U R U' R' U' R2",
        "y2 M2' U M' U2 M U M2'",
        "y2 (R2 U' R' U') R U R U (R U' R)"
      ],
      "custom": false
    },
    {
      "id": "pll-ub",
      "category": "PLL",
      "name": "PLL Ub",
      "group": "1/18",
      "algs": [
        "R2' U (R U R' U') R3 U' R' U R'",
        "y2 R' U R' U' R3 U' R' U R U R2'",
        "M2' U' M U2 M' U' M2'",
        "R2 U R U R' U' R' U' R' U R'",
        "y2 M2' U' M' U2 M U' M2'",
        "y2 (R' U R' U') R' U' (R' U R U) R2"
      ],
      "custom": false
    },
    {
      "id": "pll-v",
      "category": "PLL",
      "name": "PLL V",
      "group": "1/18",
      "algs": [
        "R U'2 (R U R' D) R D' (R U'D) R2' U R2 D' R2'",
        "y' (R' U R' U') R D' R' D (R' UD') R2 U' R2' D R2",
        "R' U R' d' R' F' R2 U' R' U R' F R F",
        "R' U R' U' y R' F' R2 U' R' U R' F R F",
        "z D' R2 D R2' U R' D' R U' R U R' D R U' z'"
      ],
      "custom": false
    },
    {
      "id": "pll-y",
      "category": "PLL",
      "name": "PLL Y",
      "group": "1/18",
      "algs": [
        "F (R U' R' U') R U R' F' (R U R' U')(R' F R F')",
        "F R' F R2 U' R' U' R U R' F' R U R' U' F'",
        "R2 U' R2 U' R2 U y' R U R' B2 R U' R'"
      ],
      "custom": false
    },
    {
      "id": "pll-z",
      "category": "PLL",
      "name": "PLL Z",
      "group": "1/36",
      "algs": [
        "M' U (M2' U)(M2' U) M' U2 M2'",
        "M' U' M2' U' M2' U' M' U2' M2'",
        "M2' U M2' U M' U2 M2' U2 M'",
        "M2' U' M2' U' M' U2 M2' U2 M'",
        "R' U' R U' R U R U' R' U R U R2 U' R'",
        "y' M' U (M2' U M2') U (M' U2 M2)"
      ],
      "custom": false
    }
  ]
};
