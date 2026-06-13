"""Backend test suite for DecisionLens AI."""
import os
import uuid
import time
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "").rstrip("/")
if not BASE_URL:
    # Read frontend .env if env var not set in shell
    try:
        with open("/app/frontend/.env") as f:
            for line in f:
                if line.startswith("REACT_APP_BACKEND_URL="):
                    BASE_URL = line.split("=", 1)[1].strip().rstrip("/")
                    break
    except Exception:
        pass

API = f"{BASE_URL}/api"

ADMIN_EMAIL = "admin@decisionlens.ai"
ADMIN_PASS = "Admin@1234"


# ---------- Fixtures ----------
@pytest.fixture(scope="session")
def admin_session():
    s = requests.Session()
    r = s.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASS}, timeout=30)
    assert r.status_code == 200, f"Login failed: {r.status_code} {r.text}"
    return s


@pytest.fixture(scope="session")
def new_user_session():
    s = requests.Session()
    email = f"test_{uuid.uuid4().hex[:8]}@example.com"
    r = s.post(f"{API}/auth/register",
               json={"email": email, "password": "TestPass@123", "name": "Test User"},
               timeout=30)
    assert r.status_code == 200, f"Register failed: {r.status_code} {r.text}"
    return s, email


# ---------- Auth ----------
class TestAuth:
    def test_root(self):
        r = requests.get(f"{API}/", timeout=15)
        assert r.status_code == 200
        assert r.json().get("app") == "DecisionLens AI"

    def test_login_success_sets_cookies(self):
        s = requests.Session()
        r = s.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASS}, timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert data["email"] == ADMIN_EMAIL
        assert data["role"] == "admin"
        # cookies
        assert "access_token" in s.cookies.get_dict()
        assert "refresh_token" in s.cookies.get_dict()
        # check httpOnly via Set-Cookie header
        sc = r.headers.get("set-cookie", "")
        assert "HttpOnly" in sc

    def test_login_invalid(self):
        r = requests.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": "wrong"}, timeout=15)
        assert r.status_code == 401

    def test_me_authenticated(self, admin_session):
        r = admin_session.get(f"{API}/auth/me", timeout=15)
        assert r.status_code == 200
        assert r.json()["email"] == ADMIN_EMAIL

    def test_me_unauthenticated(self):
        r = requests.get(f"{API}/auth/me", timeout=15)
        assert r.status_code == 401

    def test_logout(self):
        s = requests.Session()
        s.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASS}, timeout=15)
        r = s.post(f"{API}/auth/logout", timeout=15)
        assert r.status_code == 200
        # cookies cleared
        r2 = s.get(f"{API}/auth/me", timeout=15)
        assert r2.status_code == 401

    def test_register_new_user(self, new_user_session):
        s, email = new_user_session
        r = s.get(f"{API}/auth/me", timeout=15)
        assert r.status_code == 200
        assert r.json()["email"] == email
        # seeded decisions
        r2 = s.get(f"{API}/decisions", timeout=15)
        assert r2.status_code == 200
        assert len(r2.json()) > 0


# ---------- Decisions CRUD ----------
class TestDecisions:
    def test_list_decisions(self, admin_session):
        r = admin_session.get(f"{API}/decisions", timeout=15)
        assert r.status_code == 200
        items = r.json()
        assert isinstance(items, list)
        assert len(items) >= 20
        # no mongo _id
        assert all("_id" not in d for d in items)
        for d in items[:5]:
            for k in ("id", "title", "category", "risk", "status", "confidence"):
                assert k in d

    def test_filter_by_status(self, admin_session):
        r = admin_session.get(f"{API}/decisions?status=active", timeout=15)
        assert r.status_code == 200
        assert all(d["status"] == "active" for d in r.json())

    def test_filter_by_risk(self, admin_session):
        r = admin_session.get(f"{API}/decisions?risk=high", timeout=15)
        assert r.status_code == 200
        assert all(d["risk"] == "high" for d in r.json())

    def test_create_get_update_delete(self, admin_session):
        payload = {
            "title": "TEST_decision_e2e",
            "description": "test",
            "category": "technology",
            "risk": "medium",
            "status": "active",
            "confidence": 75,
            "stakeholders": ["CEO", "CTO"],
            "deadline": "2026-12-31",
        }
        r = admin_session.post(f"{API}/decisions", json=payload, timeout=15)
        assert r.status_code == 200, r.text
        created = r.json()
        did = created["id"]
        assert created["title"] == payload["title"]

        # GET single
        rg = admin_session.get(f"{API}/decisions/{did}", timeout=15)
        assert rg.status_code == 200
        assert rg.json()["title"] == payload["title"]

        # PATCH
        ru = admin_session.patch(f"{API}/decisions/{did}", json={"confidence": 90, "status": "complete"}, timeout=15)
        assert ru.status_code == 200
        assert ru.json()["confidence"] == 90
        assert ru.json()["status"] == "complete"

        # DELETE
        rd = admin_session.delete(f"{API}/decisions/{did}", timeout=15)
        assert rd.status_code == 200

        # GET 404 after delete
        rg2 = admin_session.get(f"{API}/decisions/{did}", timeout=15)
        assert rg2.status_code == 404

    def test_decisions_unauthenticated(self):
        r = requests.get(f"{API}/decisions", timeout=15)
        assert r.status_code == 401


# ---------- Dashboard ----------
class TestDashboard:
    def test_dashboard_summary(self, admin_session):
        r = admin_session.get(f"{API}/dashboard/summary", timeout=15)
        assert r.status_code == 200
        data = r.json()
        # KPIs
        kpis = data["kpis"]
        for k in ("total", "active", "completed", "confidence"):
            assert k in kpis
            assert "value" in kpis[k]
        assert kpis["total"]["value"] >= 20
        # Health
        h = data["health"]
        assert 0 <= h["score"] <= 100
        assert len(h["factors"]) == 4
        # Trends
        t = data["trends"]
        assert len(t["daily"]) == 30
        assert len(t["weekly"]) == 12
        assert len(t["monthly"]) == 12
        # Categories
        assert len(data["categories"]) == 6
        # Risk
        assert len(data["risk_distribution"]) == 4
        risks_keys = {r["risk"] for r in data["risk_distribution"]}
        assert risks_keys == {"low", "medium", "high", "critical"}
        # Recent
        assert len(data["recent_decisions"]) <= 6


# ---------- Recommendations ----------
class TestRecommendations:
    def test_recs(self, admin_session):
        r = admin_session.get(f"{API}/recommendations", timeout=15)
        assert r.status_code == 200
        recs = r.json()
        assert len(recs) >= 3
        for rec in recs:
            for k in ("id", "title", "body", "severity"):
                assert k in rec


# ---------- Sources ----------
class TestSources:
    def test_sources(self, admin_session):
        r = admin_session.get(f"{API}/sources", timeout=15)
        assert r.status_code == 200
        items = r.json()
        assert len(items) == 6
        statuses = {s["status"] for s in items}
        assert "connected" in statuses


# ---------- Chat (Gemini) ----------
class TestChat:
    def test_chat_first_message(self, admin_session):
        r = admin_session.post(f"{API}/chat",
                               json={"message": "Give me a 1-line framework for choosing between two vendors."},
                               timeout=90)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data.get("reply"), "Empty reply"
        assert len(data["reply"]) > 5
        assert data.get("session_id")
        # save for next test
        TestChat.session_id = data["session_id"]

    def test_chat_multi_turn(self, admin_session):
        sid = getattr(TestChat, "session_id", None)
        assert sid, "No session id from previous test"
        r = admin_session.post(f"{API}/chat",
                               json={"session_id": sid, "message": "Now expand point 1 in 2 sentences."},
                               timeout=90)
        assert r.status_code == 200
        assert r.json().get("reply")

        # history endpoint
        h = admin_session.get(f"{API}/chat/{sid}", timeout=15)
        assert h.status_code == 200
        msgs = h.json()
        assert len(msgs) >= 4  # 2 user + 2 assistant
