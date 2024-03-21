import { defHttp } from '@/utils/http/axios';
import { LoginParams, GetUserInfoModel } from './model/userModel';

import { ErrorMessageMode } from '#/axios';

enum Api {
  Login = '/api/app/gateway/V2/login',
  Logout = '/api/app/member/V2/applogout',
  GetUserInfo = '/api/app/gateway/V2/workUserInfo',
  GetUserPower = '/api/app/member/V2/workUserPower',
  GetUserPostion = '/api/app/member/V2/appUserPosition?',
  TestRetry = '/testRetry',
}

/**
 * @description: user login api
 */
export function loginApi(params: LoginParams, mode: ErrorMessageMode = 'modal') {
  return defHttp.post<any>(
    {
      url: Api.Login,
      data: {
        ...params,
        mode: '30',
      },
    },
    {
      errorMessageMode: mode,
    },
  );
}

/**
 * @description: getUserInfo
 */
export function getUserInfo() {
  return defHttp.get<GetUserInfoModel>({ url: Api.GetUserInfo }, { errorMessageMode: 'none' });
}
export function getUserPower() {
  const params = {
    roletypeId: 'R31',
  };
  return defHttp.get<any>({ url: Api.GetUserPower, params: params }, { errorMessageMode: 'none' });
}
export function getUserPostion(groupId) {
  const params = {
    type: 1,
    groupId: groupId,
  };
  return defHttp.get<any>(
    { url: Api.GetUserPostion, params: params },
    { errorMessageMode: 'none' },
  );
}

export function doLogout() {
  return defHttp.get({ url: Api.Logout });
}

export function testRetry() {
  return defHttp.get(
    { url: Api.TestRetry },
    {
      retryRequest: {
        isOpenRetry: true,
        count: 5,
        waitTime: 1000,
      },
    },
  );
}
