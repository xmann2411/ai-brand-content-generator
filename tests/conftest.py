"""Loads the scripts in scripts/ as modules, so the tests can call their functions directly."""
import importlib.util
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parent.parent


def load(name: str):
    spec = importlib.util.spec_from_file_location(name, ROOT / "scripts" / f"{name}.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


@pytest.fixture(scope="session")
def check_copy():
    return load("check_copy")


@pytest.fixture(scope="session")
def verify_sources():
    return load("verify_sources")


@pytest.fixture(scope="session")
def approve_plan():
    return load("approve_plan")
