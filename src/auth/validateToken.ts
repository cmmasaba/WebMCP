import axios from 'axios';
import { AuthValidationResult } from '../types';
import { config } from '../config';

export async function validateWinpToken(
  token: string,
  path: string = config.modulePath
): Promise<AuthValidationResult> {
  const url = `${config.adminBaseUrl}/winp/token/admin/${path}/${config.moduleScope}/${token}`;

  try {
    const response = await axios.get(url, {
      headers: { 'Accept': 'application/json' },
    });

    const data = response.data;

    if (!data.email || !data.account || !data.driveId) {
      return { success: false, error: 'Invalid authentication response: missing required fields' };
    }

    return {
      success: true,
      data: { email: data.email, account: data.account, driveId: data.driveId },
    };
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      if (error.response) {
        const { status, statusText, data: responseData } = error.response;
        const detail = typeof responseData === 'string' ? responseData : JSON.stringify(responseData);
        return {
          success: false,
          error: `Authentication failed: ${status} ${statusText} - ${detail}`,
        };
      } else if (error.request) {
        return {
          success: false,
          error: `Network error: ${error.code ?? error.message}`,
        };
      }
    }
    const message = error instanceof Error ? error.message : String(error);
    return {
      success: false,
      error: `Authentication error: ${message}`,
    };
  }
}
