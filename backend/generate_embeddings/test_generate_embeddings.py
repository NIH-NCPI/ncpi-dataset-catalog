"""Tests for generate_embeddings.main() against the real S-PubMedBert-MS-MARCO model.

Run from this directory: uv run python -m unittest test_generate_embeddings
"""

from __future__ import annotations

import hashlib
import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import numpy as np

import generate_embeddings

_VOCABULARY = [
    {
        "concept_id": "topmed:bp_systolic",
        "name": "Systolic BP",
        "description": "Systolic blood pressure",
    },
    {"concept_id": "topmed:hba1c", "name": "HbA1c", "description": ""},
]
_STUDIES = {"phs000001": {"focus": "Asthma"}}
_EXPECTED_TEXTS = ["Systolic BP: Systolic blood pressure", "HbA1c", "Asthma"]


def _make_repo(root: Path) -> Path:
    output = root / "catalog-build" / "classification" / "output"
    output.mkdir(parents=True)
    (output / "concept-vocabulary.json").write_text(json.dumps(_VOCABULARY))
    (root / "catalog").mkdir()
    (root / "catalog" / "ncpi-platform-studies.json").write_text(json.dumps(_STUDIES))
    return output


def _run_main(root: Path) -> None:
    with patch.object(generate_embeddings, "resolve_repo_root", return_value=root):
        generate_embeddings.main()


class GenerateEmbeddingsTest(unittest.TestCase):
    def test_writes_normalized_768_matrix_and_text_hash(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            output = _make_repo(root)
            _run_main(root)

            matrix = np.load(output / "concept-embeddings.npy", allow_pickle=False)
            self.assertEqual(matrix.shape, (len(_EXPECTED_TEXTS), 768))
            self.assertEqual(matrix.dtype, np.float32)
            np.testing.assert_allclose(np.linalg.norm(matrix, axis=1), 1.0, atol=1e-5)

            hash_lines = (output / "concept-embeddings.sha256").read_text().splitlines()
            expected_hash = hashlib.sha256("\n".join(_EXPECTED_TEXTS).encode()).hexdigest()
            self.assertEqual(hash_lines[0], expected_hash)

    def test_two_runs_give_identical_matrices(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            output = _make_repo(root)
            npy = output / "concept-embeddings.npy"
            _run_main(root)
            first = np.load(npy, allow_pickle=False)
            npy.unlink()
            _run_main(root)
            np.testing.assert_array_equal(np.load(npy, allow_pickle=False), first)


if __name__ == "__main__":
    unittest.main()
