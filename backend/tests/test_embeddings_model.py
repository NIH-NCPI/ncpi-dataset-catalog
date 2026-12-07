"""Tests for concept_search.embeddings against the real S-PubMedBert-MS-MARCO model."""

from __future__ import annotations

import numpy as np
import pytest

from concept_search import embeddings
from concept_search.index import _load_concept_descriptions, _resolve_embedding_cache_dir

_TEXTS = ["Systolic blood pressure", "Hemoglobin A1c", "Body mass index", "Asthma in children"]


def test_embed_texts_returns_normalized_768_vectors() -> None:
    vecs = embeddings.embed_texts(_TEXTS)
    assert vecs.shape == (len(_TEXTS), 768)
    assert vecs.dtype == np.float32
    np.testing.assert_allclose(np.linalg.norm(vecs, axis=1), 1.0, atol=1e-5)


def test_embed_query_returns_normalized_768_vector() -> None:
    vec = embeddings.embed_query("blood sugar")
    assert vec.shape == (768,)
    assert vec.dtype == np.float32
    assert np.linalg.norm(vec) == pytest.approx(1.0, abs=1e-5)


def test_embed_query_matches_embed_texts_row() -> None:
    np.testing.assert_allclose(
        embeddings.embed_query(_TEXTS[0]), embeddings.embed_texts(_TEXTS[:1])[0], atol=1e-5
    )


def test_encoding_is_deterministic() -> None:
    np.testing.assert_array_equal(embeddings.embed_texts(_TEXTS), embeddings.embed_texts(_TEXTS))


def test_query_ranks_related_concept_first() -> None:
    query = embeddings.embed_query("high blood pressure")
    hits = embeddings.search_embeddings(query, embeddings.embed_texts(_TEXTS), top_k=1)
    assert hits[0][0] == 0


def test_fresh_embeddings_match_shipped_concept_matrix() -> None:
    # The first rows of the shipped matrix are the measurement nodes in sorted concept-id order,
    # each embedded as "name: description" (index.py, generate_embeddings.py).
    shipped = np.load(
        _resolve_embedding_cache_dir() / "concept-embeddings.npy", allow_pickle=False
    )
    descs = sorted(_load_concept_descriptions().items())[:64]
    texts = [
        f"{info.get('name', cid)}: {info['description']}"
        if info.get("description")
        else info.get("name", cid)
        for cid, info in descs
    ]
    cosines = (embeddings.embed_texts(texts) * shipped[: len(texts)]).sum(axis=1)
    assert cosines.min() > 0.9999
