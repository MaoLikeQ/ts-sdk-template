/** 手机验证码登录 */
interface UserPhoneLoginParams {
  /** 手机号 */
  phone: string;
  /** 验证码 */
  code: string;
}
/** 用户密码登录 */
interface UserPasswordLoginParams {
  /** 用户名 */
  username: string;
  /** 密码 */
  password: string;
}

/** 用户登录参数 */
export type UserLoginParams = UserPhoneLoginParams | UserPasswordLoginParams;
