"""Hash-bound plan approval from scripts/approve_plan.py."""
import copy
import json

from conftest import ROOT

PLAN = {"status": "draft", "posts": [{"id": "post1", "title": "Jedna smokva. Četiri recepta."}]}


def approved(plan, approve_plan):
    p = copy.deepcopy(plan)
    p["status"] = "approved 2026-11-28 (Karla)"
    p["approval"] = {"by": "Karla", "plan_sha256": approve_plan.plan_hash(p)}
    return p


def test_hash_ignores_the_approval_fields(approve_plan):
    a = approved(PLAN, approve_plan)
    assert approve_plan.plan_hash(a) == approve_plan.plan_hash(PLAN)


def test_hash_does_not_depend_on_key_order(approve_plan):
    reordered = {"posts": PLAN["posts"], "status": PLAN["status"]}
    assert approve_plan.plan_hash(reordered) == approve_plan.plan_hash(PLAN)


def test_unchanged_approved_plan_passes(approve_plan):
    assert approve_plan.approval_problem(approved(PLAN, approve_plan)) is None


def test_editing_the_plan_invalidates_the_approval(approve_plan):
    p = approved(PLAN, approve_plan)
    p["posts"][0]["title"] = "Jedna smokva. Pet recepata."
    assert "changed after it was approved" in approve_plan.approval_problem(p)


def test_unapproved_and_unhashed_plans_fail(approve_plan):
    assert "not approved" in approve_plan.approval_problem(PLAN)
    no_hash = dict(PLAN, status="approved 2026-11-28 (Karla)", approval={"by": "Karla"})
    assert "no plan_sha256" in approve_plan.approval_problem(no_hash)


def test_project_plan_approval_is_current(approve_plan):
    plan = json.loads((ROOT / "plan.json").read_text(encoding="utf-8"))
    assert approve_plan.approval_problem(plan) is None
