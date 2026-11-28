"""Phase 3: records a human approval of plan.json, bound to the plan's content hash.

The hash covers the whole plan except the approval fields themselves (`status`, `approval`), so any
later change to the plan makes the approval stale, and `npm run qa` / `--check` report it.

Usage (from the project root):
    python scripts/approve_plan.py --by "Name" [--note "what was approved"] [--decision "…" …]
    python scripts/approve_plan.py --check      # exit 1 if the plan changed after approval
"""
import argparse
import hashlib
import json
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
APPROVAL_FIELDS = ("status", "approval")


def plan_hash(plan: dict) -> str:
    """SHA-256 of the plan without its approval fields, in a canonical JSON form."""
    body = {k: v for k, v in plan.items() if k not in APPROVAL_FIELDS}
    canonical = json.dumps(body, ensure_ascii=False, sort_keys=True, separators=(",", ":"))
    return hashlib.sha256(canonical.encode("utf-8")).hexdigest()


def approval_problem(plan: dict) -> str | None:
    """None if the plan is approved and unchanged since approval, otherwise the reason."""
    approval = plan.get("approval") or {}
    if not str(plan.get("status", "")).startswith("approved"):
        return "plan.json is not approved"
    if not approval.get("plan_sha256"):
        return "the approval has no plan_sha256 (run scripts/approve_plan.py)"
    if approval["plan_sha256"] != plan_hash(plan):
        return "plan.json changed after it was approved; approve it again"
    return None


def main() -> int:
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--by", help="who approves the plan")
    ap.add_argument("--note", default="", help="optional note stored with the approval")
    ap.add_argument("--decision", action="append", default=None, help="a decision made at approval (repeatable)")
    ap.add_argument("--check", action="store_true", help="only check that the approval matches the current plan")
    args = ap.parse_args()

    path = ROOT / "plan.json"
    plan = json.loads(path.read_text(encoding="utf-8"))
    if args.check:
        problem = approval_problem(plan)
        print(problem or f"approved plan unchanged (sha256 {plan_hash(plan)[:16]}…)")
        return 1 if problem else 0
    if not args.by:
        ap.error("--by is required to approve")

    today = date.today().isoformat()
    previous = plan.get("approval") or {}
    plan["status"] = f"approved {today} ({args.by})"
    plan["approval"] = {
        "date": today,
        "by": args.by,
        "plan_sha256": plan_hash(plan),
        "decisions": args.decision if args.decision is not None else previous.get("decisions", []),
        **({"note": args.note} if args.note else {}),
    }
    path.write_text(json.dumps(plan, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"plan approved by {args.by}, sha256 {plan['approval']['plan_sha256'][:16]}…")
    return 0


if __name__ == "__main__":
    sys.exit(main())
