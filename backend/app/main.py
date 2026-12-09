import os
from contextlib import asynccontextmanager

from fastapi import Depends, FastAPI, HTTPException, Response
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from .database import Base, engine, get_session
from .models import Vm, VmCreate, VmOut, VmUpdate


@asynccontextmanager
async def lifespan(_: FastAPI):
    Base.metadata.create_all(engine)
    yield


app = FastAPI(title="VM console API", lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("CORS_ORIGINS", "http://localhost:3000").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)


def find(vm_id: int, session: Session) -> Vm:
    vm = session.get(Vm, vm_id)
    if vm is None:
        raise HTTPException(404, "Virtual machine not found")
    return vm


@app.get("/api/vms", response_model=list[VmOut])
def list_vms(session: Session = Depends(get_session)):
    return session.scalars(select(Vm).order_by(Vm.id)).all()


@app.post("/api/vms", response_model=VmOut, status_code=201)
def create_vm(body: VmCreate, session: Session = Depends(get_session)):
    vm = Vm(**body.model_dump())
    session.add(vm)
    try:
        session.commit()
    except IntegrityError:
        raise HTTPException(409, "Name already in use")
    return vm


@app.patch("/api/vms/{vm_id}", response_model=VmOut)
def update_vm(vm_id: int, body: VmUpdate, session: Session = Depends(get_session)):
    vm = find(vm_id, session)
    vm.status = body.status
    session.commit()
    return vm


@app.delete("/api/vms/{vm_id}", status_code=204)
def delete_vm(vm_id: int, session: Session = Depends(get_session)):
    session.delete(find(vm_id, session))
    session.commit()
    return Response(status_code=204)
