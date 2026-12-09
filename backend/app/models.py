from typing import Literal

from pydantic import BaseModel, ConfigDict, Field
from sqlalchemy import String
from sqlalchemy.orm import Mapped, mapped_column

from .database import Base

Size = Literal["small", "medium", "large"]
Status = Literal["running", "stopped"]
VM_NAME_PATTERN = r"^[a-z][a-z0-9-]{2,29}$"


class Vm(Base):
    __tablename__ = "vms"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(30), unique=True)
    size: Mapped[str] = mapped_column(String(10))
    status: Mapped[str] = mapped_column(String(10), default="stopped")


class VmCreate(BaseModel):
    name: str = Field(pattern=VM_NAME_PATTERN)
    size: Size


class VmUpdate(BaseModel):
    status: Status


class VmOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    name: str
    size: Size
    status: Status
