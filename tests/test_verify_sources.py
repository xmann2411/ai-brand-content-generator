"""Source verification from scripts/verify_sources.py: excerpts are re-found in the stored page text."""
import json

from conftest import ROOT


def test_normalise_ignores_case_whitespace_and_quotes(verify_sources):
    assert verify_sources.contains("Dida je rekao:\n  „Priroda je u najmanjemu NAJVEĆA”", '"priroda je u najmanjemu najveća"')


def test_missing_excerpt_is_not_found(verify_sources):
    assert not verify_sources.contains("Sastojci: šljiva.", "Sastojci: šljiva, šećer")


def test_label_photo_and_instagram_facts_are_manual(verify_sources):
    assert "photo" in verify_sources.manual_reason({"status": "verified", "url": "https://x/packshot.png"})
    assert "Instagram" in verify_sources.manual_reason({"status": "verified", "url": "https://www.instagram.com/p/x/"})
    assert "assumption" in verify_sources.manual_reason({"status": "assumption", "url": None})
    assert verify_sources.manual_reason({"status": "verified", "url": "https://didaboza.hr/hr/x/", "excerpts": ["a"]}) is None


def test_verify_records_hash_and_reports_missing_excerpt(verify_sources, tmp_path, monkeypatch):
    (tmp_path / "crawl" / "txt").mkdir(parents=True)
    (tmp_path / "crawl" / "txt" / "001.txt").write_text("Sastojci: šljiva. Sadrži prirodno prisutne šećere.", encoding="utf-8")
    monkeypatch.setattr(verify_sources, "ROOT", tmp_path)
    pages = {"https://www.didaboza.hr/hr/sljiva/": {"slug": "001"}}
    sources = {"facts": [
        {"id": "ok", "status": "verified", "url": "https://didaboza.hr/hr/sljiva", "excerpts": ["sastojci: šljiva"]},
        {"id": "bad", "status": "verified", "url": "https://didaboza.hr/hr/sljiva", "excerpts": ["pun vitamina"]},
    ]}
    problems = verify_sources.verify(sources, pages, "2026-11-28")
    ok, bad = sources["facts"]
    assert ok["verification"]["found"] and len(ok["verification"]["source_sha256"]) == 64
    assert not bad["verification"]["found"] and bad["verification"]["missing"] == ["pun vitamina"]
    assert problems == ['bad: excerpt not found in 001.txt: "pun vitamina"']


def test_project_sources_are_recorded_as_verified():
    """Every verified fact in the repository has a verification record, and no website excerpt is missing."""
    facts = [f for f in json.loads((ROOT / "sources.json").read_text(encoding="utf-8"))["facts"] if f["status"] == "verified"]
    assert facts and all("verification" in f for f in facts)
    assert all(f["verification"]["found"] for f in facts if f["verification"]["method"] == "excerpt")
