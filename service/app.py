from __future__ import annotations

import shutil
import uuid
from pathlib import Path

from dotenv import load_dotenv
from fastapi import BackgroundTasks, FastAPI, File, Form, HTTPException, UploadFile
from fastapi.responses import FileResponse, HTMLResponse
from fastapi.staticfiles import StaticFiles

from models import FactSheet, Job, JobBrief, Language, StagePreset
from orchestrator import run_pipeline

SERVICE_DIR = Path(__file__).parent
REPO_ROOT = SERVICE_DIR.parent
GENERATED_ROOT = REPO_ROOT / "generated"
TEMPLATE_DIR = REPO_ROOT / "tools" / "remotion-starter"

load_dotenv(REPO_ROOT / ".env")

GENERATED_ROOT.mkdir(exist_ok=True)

app = FastAPI(title="DAJA AI Video Service (MVP)")


def scaffold_job_dir(job_id: str) -> Path:
    """Copy the Remotion starter template into a fresh job workspace.

    node_modules is skipped in the copy (large, and template-shared) — a
    symlink/junction back to the template's node_modules is created instead so
    `npx remotion` works in the job dir without a per-job npm install.
    """
    job_dir = GENERATED_ROOT / job_id
    shutil.copytree(
        TEMPLATE_DIR,
        job_dir,
        ignore=shutil.ignore_patterns("node_modules", "out", ".git"),
    )
    template_modules = TEMPLATE_DIR / "node_modules"
    job_modules = job_dir / "node_modules"
    if template_modules.exists() and not job_modules.exists():
        try:
            job_modules.symlink_to(template_modules, target_is_directory=True)
        except OSError:
            # Windows without dev-mode/admin can't symlink — fall back to a
            # junction via mklink, which doesn't require elevated privileges.
            import subprocess

            subprocess.run(
                ["cmd", "/c", "mklink", "/J", str(job_modules), str(template_modules)],
                check=True,
                capture_output=True,
            )
    return job_dir


@app.get("/", response_class=HTMLResponse)
async def index() -> HTMLResponse:
    html_path = SERVICE_DIR / "static" / "index.html"
    return HTMLResponse(html_path.read_text(encoding="utf-8"))


@app.post("/jobs")
async def create_job(
    background_tasks: BackgroundTasks,
    file: UploadFile = File(...),
    target_duration_s: int = Form(45),
    language: Language = Form(Language.en),
    style_preset: StagePreset = Form(StagePreset.daja_default),
    notes: str = Form(""),
    fact_name_en: str = Form(""),
    fact_name_zh: str = Form(""),
    fact_title_en: str = Form(""),
    fact_title_zh: str = Form(""),
    fact_company: str = Form(""),
    fact_license_no: str = Form(""),
    fact_contact: str = Form(""),
) -> dict:
    job_id = uuid.uuid4().hex[:12]
    job_dir = scaffold_job_dir(job_id)

    raw_dir = job_dir / "raw"
    raw_dir.mkdir(exist_ok=True)
    raw_path = raw_dir / (file.filename or "upload.mp4")
    with raw_path.open("wb") as f:
        shutil.copyfileobj(file.file, f)

    brief = JobBrief(
        target_duration_s=target_duration_s,
        language=language,
        style_preset=style_preset,
        notes=notes,
        facts=FactSheet(
            name_en=fact_name_en,
            name_zh=fact_name_zh,
            title_en=fact_title_en,
            title_zh=fact_title_zh,
            company=fact_company,
            license_no=fact_license_no,
            contact=fact_contact,
        ),
    )
    job = Job(id=job_id, brief=brief, raw_filename=raw_path.name)
    job.save(GENERATED_ROOT)

    background_tasks.add_task(run_pipeline, job, GENERATED_ROOT, raw_path)

    return {"job_id": job_id}


@app.get("/jobs/{job_id}")
async def get_job(job_id: str) -> dict:
    try:
        job = Job.load(GENERATED_ROOT, job_id)
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail="job not found")
    return job.model_dump()


@app.get("/jobs/{job_id}/video")
async def get_job_video(job_id: str) -> FileResponse:
    try:
        job = Job.load(GENERATED_ROOT, job_id)
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail="job not found")
    if job.status != "done" or not job.final_video:
        raise HTTPException(status_code=409, detail="job not finished")
    video_path = GENERATED_ROOT / job_id / job.final_video
    if not video_path.exists():
        raise HTTPException(status_code=404, detail="video file missing")
    return FileResponse(video_path, media_type="video/mp4", filename=video_path.name)


app.mount("/static", StaticFiles(directory=str(SERVICE_DIR / "static")), name="static")
