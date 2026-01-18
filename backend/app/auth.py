import bcrypt
from jose import jwt, JWTError, ExpiredSignatureError
from datetime import datetime, timedelta
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from .config import SECRET_KEY, ALGORITHM, ACCESS_TOKEN_EXPIRE_MINUTES
from .database import SessionLocal
from .models import User

security = HTTPBearer()

def hash_password(p):
    """
    Хеширует пароль с помощью bcrypt.
    Bcrypt имеет ограничение на длину пароля в 72 байта.
    Обрезаем пароль до 72 байт (UTF-8), если он длиннее.
    """
    if not isinstance(p, str):
        p = str(p)
    
    # Кодируем в UTF-8 для правильного подсчёта байт
    p_bytes = p.encode('utf-8')
    
    # Обрезаем до 72 байт, если пароль длиннее (bcrypt лимит)
    if len(p_bytes) > 72:
        p_bytes = p_bytes[:72]
    
    # Хешируем пароль напрямую через bcrypt
    # bcrypt.hashpw принимает байты и возвращает байты
    salt = bcrypt.gensalt()
    hashed = bcrypt.hashpw(p_bytes, salt)
    
    # Возвращаем строку (passlib ожидает строку, но мы используем bcrypt напрямую)
    return hashed.decode('utf-8')

def verify_password(p, h):
    """
    Проверяет пароль с помощью bcrypt.
    При проверке тоже обрезаем пароль до 72 байт, если он длиннее.
    """
    if not isinstance(p, str):
        p = str(p)
    
    if not h:
        return False
    
    try:
        # Кодируем пароль в UTF-8
        p_bytes = p.encode('utf-8')
        
        # Обрезаем до 72 байт, если пароль длиннее (та же логика, что и в hash_password)
        if len(p_bytes) > 72:
            p_bytes = p_bytes[:72]
        
        # Кодируем хеш в байты
        h_bytes = h.encode('utf-8') if isinstance(h, str) else h
        
        # Проверяем пароль через bcrypt
        result = bcrypt.checkpw(p_bytes, h_bytes)
        return result
    except Exception as e:
        return False

def create_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

def create_reset_token(email: str, user_id: int):
    """Создаёт токен для сброса пароля (действителен 1 час)"""
    to_encode = {"sub": email, "user_id": user_id, "type": "password_reset"}
    expire = datetime.utcnow() + timedelta(hours=1)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

def verify_reset_token(token: str):
    """Проверяет токен сброса пароля и возвращает данные пользователя"""
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        if payload.get("type") != "password_reset":
            return None
        return {"email": payload.get("sub"), "user_id": payload.get("user_id")}
    except ExpiredSignatureError:
        return None
    except JWTError:
        return None

def verify_token(token: str):
    """Проверяет JWT токен и возвращает payload"""
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except ExpiredSignatureError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token expired",
            headers={"WWW-Authenticate": "Bearer"},
        )
    except JWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token",
            headers={"WWW-Authenticate": "Bearer"},
        )

def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    """Получает текущего пользователя из JWT токена"""
    token = credentials.credentials
    payload = verify_token(token)
    user_id = payload.get("user_id")
    
    if user_id is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token: user_id not found",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    db = SessionLocal()
    try:
        user = db.query(User).filter(User.id == user_id).first()
        if user is None:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="User not found",
                headers={"WWW-Authenticate": "Bearer"},
            )
        return user
    finally:
        db.close()
