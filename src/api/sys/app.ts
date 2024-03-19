/* eslint-disable prettier/prettier */
import { defHttp } from '@/utils/http/axios';
import SHA256 from 'crypto-js/sha256';

enum Api {
  GetAppInfo = '/api/plat/gateway/V2/platLogin',
}
/**
 * @description: getAppInfo
 */
export function getAppInfo() {
  const token = 'wioc_a_h5';
  const nonce = '123456789abcdefg';
  const timeStamp = Date.parse(new Date()) / 1000;
  const accountId = token;

  const str = timeStamp + token + nonce + ',' + accountId + ',,,' + timeStamp;
  const sign = SHA256(str).toString().toUpperCase();

  return defHttp.post<any>(
    {
      url: Api.GetAppInfo,
      headers: {
        token: token,
        'x-ioc-uid': token,
        'x-ioc-timestamp': timeStamp,
        'x-ioc-signature': sign,
        'x-ioc-nonce': nonce,
        'ioc-plat-id': accountId,
      },
    },
    { errorMessageMode: 'none' },
  );
}
