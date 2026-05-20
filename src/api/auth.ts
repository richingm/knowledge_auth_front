import request from '@/utils/request'

export interface LoginReq {
  username: string
  password: string
}

export interface RefreshReq {
  refreshToken: string
}

export interface LoginResp {
  accessToken: string
  refreshToken: string
  expiresIn: number
}

export interface ProfileResp {
  id: number
  username: string
  role: string
}

export interface LogoutReq {
  token: string
}

export const login = (data: LoginReq) => {
  return request.post<LoginResp>('/user/login', data)
}

export const refreshToken = (data: RefreshReq) => {
  return request.post<LoginResp>('/user/refresh', data)
}

export const getProfile = (targetId: number) => {
  return request.get<ProfileResp>(`/user/profile/${targetId}`)
}

export const logout = (data: LogoutReq) => {
  return request.post('/user/logout', data)
}
