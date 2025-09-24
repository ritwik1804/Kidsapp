from sqlalchemy import Boolean, Column, ForeignKey, Integer, String, Text
from sqlalchemy.orm import relationship

from .database import Base


class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, index=True, nullable=False)
    email = Column(String(100), unique=True, index=True, nullable=False)
    password = Column(String(255), nullable=False)
    role = Column(String(10), nullable=False)  # "child" or "parent"

    folders = relationship("Folder", back_populates="owner")

class Folder(Base):
    __tablename__ = "folders"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    user_id = Column(Integer, ForeignKey("users.id"))

    owner = relationship("User", back_populates="folders")
    notes = relationship("Note", back_populates="folder")

class Note(Base):
    __tablename__ = "notes"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(200), nullable=False)
    content = Column(Text, nullable=True)
    tags = Column(String(255), nullable=True)
    folder_id = Column(Integer, ForeignKey("folders.id"))

    folder = relationship("Folder", back_populates="notes")
    checkboxes = relationship("CheckboxItem", back_populates="note")

class CheckboxItem(Base):
    __tablename__ = "checkbox_items"
    id = Column(Integer, primary_key=True, index=True)
    text = Column(String(255), nullable=False)
    checked = Column(Boolean, default=False)
    note_id = Column(Integer, ForeignKey("notes.id"))

    note = relationship("Note", back_populates="checkboxes")

    note = relationship("Note", back_populates="checkboxes")

    note = relationship("Note", back_populates="checkboxes")
