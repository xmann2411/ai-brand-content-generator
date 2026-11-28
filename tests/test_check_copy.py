"""Copy rules from scripts/check_copy.py: forbidden claims, sources, headline length, hashtags."""
import json

import pytest

from conftest import ROOT

SOURCES = {"facts": [{"id": "plum-label"}, {"id": "plum-ingredients"}]}


def post(caption="Kad zahladi, na stol ide šljiva.", headline="Didina šljiva.", pid="post2",
         sources=("plum-label",), hashtags=("#didaboza", "#pekmez", "#sljiva")):
    return {"posts": [{
        "id": pid, "caption": caption, "hashtags": list(hashtags), "caption_sources": [],
        "image": {"headline": headline, "label": "PEKMEZ · 240 G", "sources": list(sources)},
    }]}


def test_clean_post_has_no_problems(check_copy):
    assert check_copy.find_problems(post(), SOURCES) == []


@pytest.mark.parametrize("text", ["Pekmez bez šećera.", "BEZ ŠEĆERA", "bez   šećera"])
def test_sugar_free_is_forbidden(check_copy, text):
    problems = check_copy.find_problems(post(caption=text), SOURCES)
    assert any("sugar-free" in p for p in problems)


@pytest.mark.parametrize("text", ["Pekmez bez dodanog šećera.", "BEZ DODANOG ŠEĆERA"])
def test_no_added_sugar_is_allowed(check_copy, text):
    assert check_copy.find_problems(post(caption=text), SOURCES) == []


@pytest.mark.parametrize("text, rule", [
    ("Pogodno za dijabetičare.", "diabetics"),
    ("Pun vitamina.", "vitamins"),
    ("Smanjuje krvni tlak.", "blood pressure"),
    ("Popust 20 %!", "percentage or price"),
    ("Samo 3,58 €", "percentage or price"),
    ("Naš najpoznatiji džem.", "unverifiable superlative"),
    ("Zdrav doručak.", "health claim"),
    ("Eko pekmez.", "eco/organic"),
])
def test_forbidden_claims_are_reported(check_copy, text, rule):
    problems = check_copy.find_problems(post(caption=text), SOURCES)
    assert any(rule in p for p in problems), problems


def test_eco_word_is_reported_for_the_plum_post_only(check_copy):
    assert check_copy.find_problems(post(caption="Ekološki džem.", pid="post1"), SOURCES) == []
    assert any("for the plum spread" in p for p in check_copy.find_problems(post(caption="Ekološki džem."), SOURCES))


def test_unknown_source_is_reported(check_copy):
    problems = check_copy.find_problems(post(sources=("does-not-exist",)), SOURCES)
    assert any("source not found" in p and "does-not-exist" in p for p in problems)


def test_headline_limit_is_36_characters(check_copy):
    assert check_copy.find_problems(post(headline="x" * 36), SOURCES) == []
    assert any("headline longer" in p for p in check_copy.find_problems(post(headline="x" * 37), SOURCES))


@pytest.mark.parametrize("tags", [("#pekmez", "#didaboza", "#sljiva"), ("#didaboza", "#pekmez"), ("#didaboza",) + ("#a",) * 5])
def test_hashtag_rules(check_copy, tags):
    assert any("hashtags must" in p for p in check_copy.find_problems(post(hashtags=tags), SOURCES))


def test_project_copy_passes(check_copy):
    """The real copy.json in the repository must pass its own rules."""
    copy = json.loads((ROOT / "copy.json").read_text(encoding="utf-8"))
    sources = json.loads((ROOT / "sources.json").read_text(encoding="utf-8"))
    assert check_copy.find_problems(copy, sources) == []
