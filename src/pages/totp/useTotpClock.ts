import { useEffect, useState } from "react";

import { PERIOD } from "./totp-utils";

/** 全页共用的秒级时钟：所有验证码随同一个 step 刷新，倒计时进度也保持一致 */
export const useTotpClock = (period: number = PERIOD) => {
  const [now, setNow] = useState<number>(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(Date.now());
    }, 500);

    return () => window.clearInterval(timer);
  }, []);

  const seconds = Math.floor(now / 1000);
  const remaining = period - (seconds % period);

  return {
    step: Math.floor(seconds / period),
    remaining,
    percent: (remaining / period) * 100,
  };
};
