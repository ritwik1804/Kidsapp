from typing import List, Optional

from pydantic import BaseModel, EmailStr


class CheckboxItemBase(BaseModel):
    text: str
    checked: bool = False

class CheckboxItemCreate(CheckboxItemBase):
    pass

class CheckboxItem(CheckboxItemBase):
    id: int
    class Config:
        orm_mode = True

class NoteBase(BaseModel):
    title: str
    content: Optional[str] = None
    tags: Optional[str] = None

class NoteCreate(NoteBase):
    pass

class Note(NoteBase):
    id: int
    checkboxes: List[CheckboxItem] = []
    class Config:
        orm_mode = True

class FolderBase(BaseModel):
    name: str

class FolderCreate(FolderBase):
    pass

class Folder(FolderBase):
    id: int
    notes: List[Note] = []
    class Config:
        orm_mode = True

class UserBase(BaseModel):
    username: str
    email: EmailStr

class UserCreate(UserBase):
    password: str
    role: str

class User(UserBase):
    id: int
    role: str
    folders: List[Folder] = []
    class Config:
        orm_mode = True
    class Config:
        orm_mode = True
    class Config:
        orm_mode = True
