from pydantic import BaseModel, constr
from typing import Literal

class StoryModel(BaseModel):
    title: constr(strip_whitespace=True, min_length=1)
    content: constr(strip_whitespace=True, min_length=1)
    category: Literal['academic', 'personal', 'professional']
