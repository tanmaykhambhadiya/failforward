from pydantic import BaseModel, EmailStr, constr, conint

class UserRegisterModel(BaseModel):
    name: constr(strip_whitespace=True, min_length=1)
    email: EmailStr
    password: constr(min_length=6)
    gender: constr(strip_whitespace=True, min_length=1)
    age: conint(ge=13, le=120)

class UserLoginModel(BaseModel):
    email: EmailStr
    password: constr(min_length=6)
